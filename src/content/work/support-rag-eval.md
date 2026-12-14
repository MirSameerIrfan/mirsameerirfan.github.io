---
title: "Support RAG Eval"
challenge: "When should a support bot say “I don’t know”?"
solution: "I built a Python test suite for a bot that answers questions using Wix help articles. For 20 questions the articles couldn’t answer, the bot acknowledged the gap 14 times in the baseline evaluation."
summary: "I built a support bot and a Python test suite to find out whether it retrieves the right articles, gives correct answers and knows when the documentation falls short."
year: 2026
role: "AI engineering and evaluation"
status: "In progress · Baseline measured"
order: 0
stack:
  - Python
  - Google Cloud Discovery Engine
  - Gemini
  - Beautiful Soup
  - pytest
repo: "https://github.com/MirSameerIrfan/support-rag-eval"
---

## Where did the answer go wrong?

A support bot can find the right article and still leave out an important step. It can also give a plausible answer to a question the help center never covers. I wanted to tell those failures apart.

I used [WixQA](https://huggingface.co/datasets/Wix/WixQA) to build a bot that searches Wix help articles before writing a response. This is called retrieval-augmented generation (RAG). My Python code records each search, answer and citation so I can trace a mistake back to the source.

## What I measured

The first run used the **tuning set**. I’m using these results to choose settings and keeping the final test set separate.

- **Search.** For 160 of 200 answerable questions, at least one needed article appeared in the first ten results. All the required articles appeared for 147 of those 200 questions.
- **Answer quality.** I checked a random sample of 30 answers by hand. Of those, 23 were fully correct, six missed an important detail and one was wrong.
- **Knowing when to stop.** For 14 of 20 questions outside the articles’ scope, the bot acknowledged it didn’t have enough information to answer.

## Can I trust the automatic grading?

I compared the automatic graders with 80 answers I graded myself. On the random sample, one grader caught six of the seven flawed answers but also rejected four of the 23 correct ones. That’s why I used the human grades for the baseline.

[Read the baseline scorecard](https://github.com/MirSameerIrfan/support-rag-eval/blob/4134f4f73a4cab46674db6bbada7b5fc781e7d3f/docs/scorecard.md) or [see how the graders compared](https://github.com/MirSameerIrfan/support-rag-eval/blob/4134f4f73a4cab46674db6bbada7b5fc781e7d3f/eval/results/grader_test.json).
