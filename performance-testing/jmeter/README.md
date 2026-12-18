# Performance Testing — Apache JMeter

Non-functional load test plan (`jsonplaceholder-load-test.jmx`) configured with polite, portfolio-safe concurrency against the public **JSONPlaceholder** demo API (`https://jsonplaceholder.typicode.com`).

## Workload Profile

- **Virtual Users (Threads):** 10
- **Ramp-Up Period:** 10 seconds (1 VU/sec)
- **Iterations:** 3 loops per VU (30 total requests)
- **Think Time:** 500 ms constant timer between iterations
- **Assertions:** HTTP `200 OK` status check + Duration SLA (`<= 2000 ms`)

## Target SLA Thresholds (Benchmark Reference)

| Metric | Target Threshold |
|---|---|
| Error Rate | `< 1.0%` |
| p95 Response Time | `<= 1500 ms` |
| Max Response Time | `<= 2000 ms` |

## Run in Non-GUI CLI Mode & Generate HTML Dashboard

```bash
jmeter -n \
  -t performance-testing/jmeter/jsonplaceholder-load-test.jmx \
  -l performance-testing/jmeter/results.jtl \
  -e -o performance-testing/jmeter/html-report
```

> **Ethics & Safety Note:** Concurrency is intentionally capped at 10 VUs with think time so portfolio runs never overload public demo endpoints. For stress/soak tests (100+ VUs), always point `HOST` to a local/staging instance.
