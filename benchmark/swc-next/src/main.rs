use std::{
    env,
    error::Error,
    hint::black_box,
    io::{self, Read, Write},
    time::{Duration, Instant},
};

use swc_next_allocator::Allocator;
use swc_next_ecma_parser::{CommentMode, NoTokenParserConfig, Options, Parser};
use swc_next_type_strip::{Lang, SourceType, strip_types};

const WARMUP: Duration = Duration::from_millis(300);
const SAMPLE: Duration = Duration::from_millis(100);
const SAMPLE_COUNT: usize = 7;

fn main() -> Result<(), Box<dyn Error>> {
    let mut args = env::args().skip(1);
    let action = args.next();
    if args.next().as_deref() != Some("strip") || args.next().is_some() {
        return Err("Usage: syntaxase-swc-next-benchmark <inspect|measure> strip".into());
    }

    let mut source = String::new();
    io::stdin().read_to_string(&mut source)?;
    match action.as_deref() {
        Some("inspect") => io::stdout().write_all(strip(&source)?.as_bytes())?,
        Some("measure") => measure(&source)?,
        _ => return Err("Expected inspect or measure".into()),
    }
    Ok(())
}

fn strip(source: &str) -> Result<String, Box<dyn Error>> {
    let allocator = Allocator::default();
    let options = Options {
        source_type: SourceType::Unambiguous,
        lang: Lang::Ts,
        preserve_parens: true,
        comments: CommentMode::None,
        ..Options::default()
    };
    let parsed = Parser::init(&allocator, source, options, NoTokenParserConfig).parse();
    if let Some(diagnostic) = parsed.diagnostics.first() {
        return Err(diagnostic.message.to_string().into());
    }

    let result = strip_types(&parsed.ast);
    if let Some(unsupported) = result.unsupported_syntax {
        return Err(unsupported.kind.message().into());
    }
    Ok(result.code.into_owned())
}

fn run_once(source: &str) -> Result<usize, Box<dyn Error>> {
    let code = strip(black_box(source))?;
    black_box(&code);
    Ok(code.len())
}

fn measure(source: &str) -> Result<(), Box<dyn Error>> {
    let mut checksum = 0usize;
    let mut warmup_iterations = 0;
    let start = Instant::now();
    while start.elapsed() < WARMUP {
        checksum = checksum.wrapping_add(run_once(source)?);
        warmup_iterations += 1;
    }

    let mut calibration = [0; 3];
    for elapsed in &mut calibration {
        *elapsed = measure_iterations(source, 1, &mut checksum)?;
    }
    calibration.sort_unstable();
    let iterations = (SAMPLE.as_nanos() / calibration[1].max(1)).clamp(1, 10_000) as usize;

    let mut samples = [0; SAMPLE_COUNT];
    for sample in &mut samples {
        *sample = measure_iterations(source, iterations, &mut checksum)? / iterations as u128;
    }
    samples.sort_unstable();
    let median = samples[SAMPLE_COUNT / 2];
    println!(
        "{{\"medianNanoseconds\":{median},\"iterationsPerSample\":{iterations},\"warmupIterations\":{warmup_iterations},\"checksum\":{checksum}}}"
    );
    Ok(())
}

fn measure_iterations(
    source: &str,
    iterations: usize,
    checksum: &mut usize,
) -> Result<u128, Box<dyn Error>> {
    let start = Instant::now();
    for _ in 0..iterations {
        *checksum = checksum.wrapping_add(run_once(source)?);
    }
    Ok(start.elapsed().as_nanos())
}
