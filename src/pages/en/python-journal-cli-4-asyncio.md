---
layout: ../../layouts/EnPost.astro
title: "CLI journal project (4/6): asyncio and batch reads"
description: "Use gather, a semaphore, and run_in_executor so disk reads of several logs do not block the event loop. Twelve exercises, plus a sync fallback."
updated: "19 December 2026"
schemaUpdated: "2026-12-19"
heroImage: "/images/illustrations/projet-av-journal-4-asyncio-batch.webp"
faqSchema:
  - question: "Why run_in_executor around open()?"
    answer: "A synchronous open and read blocks the event loop. Running that work in a thread lets the loop keep scheduling other tasks."
  - question: "When does the async version win nothing?"
    answer: "On a slow disk, or with tiny files, scheduling overhead can cancel any gain over a plain synchronous loop."
  - question: "What is the semaphore for in batch log reads?"
    answer: "It caps how many executor jobs run at once so you do not open dozens of huge files simultaneously and exhaust RAM or file handles."
  - question: "Should the CLI always use async?"
    answer: "Offer --no-async for debugging and restricted environments; document both paths as exercise 12 suggests."
---

Some links on this page are affiliate links. The button opens Amazon so you can check today's price.

<section class="gt-answer">
<div class="gt-answer__body">
<h2 id="the-answer-in-30-seconds">The answer in 30 seconds</h2>
<p>Chapter 4 parses <strong>many log files</strong> without freezing the event loop: <code>asyncio.gather</code>, a <code>Semaphore</code> to limit parallelism, and <code>run_in_executor</code> (or <code>to_thread</code>) around blocking <code>open</code> reads. Keep a synchronous <code>--no-async</code> fallback for classrooms where asyncio is overkill.</p>
</div>
<figure class="gt-answer__media"><img src="/images/illustrations/projet-av-journal-4-asyncio-batch.webp" alt="Journal CLI asyncio batch read architecture" width="960" height="540" loading="eager" decoding="async" /></figure>
</section>

<section class="gt-points">
<h2 id="points">Batch asyncio sketch</h2>
<ul>
<li><strong>Limit:</strong> <code>Semaphore(4)</code> (tune to disk and RAM).</li>
<li><strong>Per file:</strong> <code>await loop.run_in_executor(None, parse_sync, path)</code>.</li>
<li><strong>Merge:</strong> <code>gather</code> partial reports, then combine Counters.</li>
<li><strong>CLI flag:</strong> <code>--no-async</code> sequential path for simpler debugging.</li>
<li><strong>Prior chapter:</strong> <a href="/en/python-journal-cli-3-decorators/">decorators and metrics</a>.</li>
</ul>
</section>

When you analyze **several large files**, you can **run the work in parallel**: **`asyncio.gather`** starts tasks that **wait** on I/O. **Careful**: reading a file with synchronous **`open()`** **blocks** the loop. A common pattern is **`await loop.run_in_executor(None, parse_file_sync, path)`**, where **`parse_file_sync`** reads and aggregates in a **thread** (disk I/O often releases the GIL).

A minimal alternative is to stay **fully synchronous** with **`concurrent.futures.ThreadPoolExecutor`** for this project — but **document** the choice: the **advanced course** asks you to illustrate **`asyncio`**.

Previous chapter: [decorators and metrics](/en/python-journal-cli-3-decorators/).

## Recommended sketch

```python
async def process_paths(paths: list[Path]) -> Report:
    loop = asyncio.get_running_loop()
    sem = asyncio.Semaphore(4)

    async def one(p: Path):
        async with sem:
            return await loop.run_in_executor(None, parse_and_count, p)

    parts = await asyncio.gather(*[one(p) for p in paths])
    return merge_reports(parts)
```

## Exercises (12)

**Exercise 1** — Write **`asyncio.run`** plus a **`main()`** coroutine that **`await asyncio.sleep(0)`**. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">import asyncio
async def main():
    await asyncio.sleep(0)
asyncio.run(main())</code></pre>
</div>
</details>

**Exercise 2** — Limit concurrency to **4** files with **`Semaphore(4)`**. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">sem = asyncio.Semaphore(4)
async with sem:
    ...</code></pre>
</div>
</details>

**Exercise 3** — Why **`run_in_executor`** for **`open`** / reading? <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Avoid blocking the event loop on synchronous I/O.</code></pre>
</div>
</details>

**Exercise 4** — Merge two **`Counter`** objects with **`sum`** or **`counter.update`**. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">from collections import Counter
a = Counter({"INFO": 1})
a.update(Counter({"INFO": 2, "ERROR": 1}))</code></pre>
</div>
</details>

**Exercise 5** — **`gather`** with **`return_exceptions=True`**: the case of a **missing** file. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Collect FileNotFoundError in the list for an error report.</code></pre>
</div>
</details>

**Exercise 6** — **`asyncio.run`** must not be called **inside** a coroutine — why? <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python"># Nested loops are not allowed; await coroutines instead.</code></pre>
</div>
</details>

**Exercise 7** — Benchmark: **sync** versus **async plus executor** on 10 files — when is the gain zero? <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">On a slow disk or with tiny files; scheduling overhead.</code></pre>
</div>
</details>

**Exercise 8** — **`aiofiles`** (third party) — when should you add it? <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Native async read and write without a thread pool; a pip dependency.</code></pre>
</div>
</details>

**Exercise 9** — **`uvloop`** — the context (Linux/macOS). <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">A faster alternative event loop; optional.</code></pre>
</div>
</details>

**Exercise 10** — **`asyncio.to_thread`** (3.9+) — equivalent to `run_in_executor`. <span class="exo-badge exo-badge--inter">Intermediate</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">await asyncio.to_thread(parse_and_count, path)</code></pre>
</div>
</details>

**Exercise 11** — A synchronous **`main`** calls **`asyncio.run`** once — a single **entry point**. <span class="exo-badge exo-badge--simple">Easy</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-python">def main():
    return asyncio.run(amain())</code></pre>
</div>
</details>

**Exercise 12** — Document the **fallback**: if **`--no-async`**, process files sequentially and synchronously. <span class="exo-badge exo-badge--hard">Hard</span>

<details class="exercise-solution">
<summary class="exercise-solution__summary">Show the solution</summary>
<div class="exercise-solution__body">
<pre class="exercise-solution__pre"><code class="language-text">Works in restricted environments; simpler to debug.</code></pre>
</div>
</details>

## Next

[Typing and mypy](/en/python-journal-cli-5-typing-mypy/)

<section class="gsc-intent-conclusion" aria-labelledby="gsc-intent-conclusion-title">
<h2 id="gsc-intent-conclusion-title">Our conclusion</h2>
<p>Implement <code>gather</code> plus a semaphore before micro-optimising—if synchronous <code>--no-async</code> and async paths return the same counts on three sample logs, you are ready for <a href="/en/python-journal-cli-5-typing-mypy/">mypy</a> on the report types.</p>
</section>

<section class="gt-faq">
<h2 id="gt-faq-title">Questions readers ask</h2>
<details class="gt-fold gt-fold--faq"><summary>Why run_in_executor for file reads?</summary><p>Blocking <code>open</code>/<code>read</code> would stall every other task on the loop.</p></details>
<details class="gt-fold gt-fold--faq"><summary>When does async not help?</summary><p>Tiny files or slow disks where scheduling overhead dominates—keep a sync fallback.</p></details>
<details class="gt-fold gt-fold--faq"><summary>Why a Semaphore?</summary><p>It prevents too many simultaneous reads from exhausting memory or handles.</p></details>
<details class="gt-fold gt-fold--faq"><summary>One asyncio.run entry?</summary><p>Yes—synchronous <code>main</code> calls <code>asyncio.run</code> once (exercise 11).</p></details>
</section>

## Amazon

Check today's price on Amazon
