---
title: "Beyond LLMs: The Artificial Intelligence of Things"
seoTitle: "Beyond LLMs · On-device AI and inference costs"
seoDescription: "When does it make sense to run AI locally? A look at latency, inference costs and autonomy in industrial devices."
subtitle: "The next major cycle in artificial intelligence: speed, latency, cost and distributed intelligence."
description: "Once a model can handle the task, what changes when it can run on the device itself? From the economics of inference to robotics."
date: "2026-12-19"
category: "Artificial intelligence"
cover: "/beyond-llms.webp"
---

> **A note on the use of AI:** I used AI to review and improve the writing and structure of this article. I don’t write articles very often, and AI helps me organise my thoughts and make them easier to read, sparing readers my usual tendency to ramble from one disconnected idea to the next. I’ve personally reviewed the final text, and all the ideas, lines of reasoning and hypotheses presented here are my own.

I think we’re approaching a point where large foundation models are intelligent enough for most purposes. Models like Opus and Astra can handle the vast majority of the tasks we give them, provided they have the right context and tools.

Their intelligence will continue to improve, probably at a progressively slower pace and with diminishing returns across many of their applications.

Over the next few years, I believe the most significant advances will come in three areas: inference speed, latency and cost.

The impact of latency is particularly apparent when we use agents to interact with desktop applications. To complete a task, an agent has to interpret what’s on the screen, perform an action and assess the result before moving on. Even a small delay between actions adds up when the agent repeats this process dozens of times.

One recent example is [Skydive](https://openai.com/index/meet-skydive/), which OpenAI introduced in December 2026. Using the same model, GPT-6.1 Terra, OpenAI made its computer use system 17 times faster to respond, and up to 26 times faster in its highest-performance mode.

On the OSWorld 2.1 benchmark, that translates into a drop in average task completion time from eleven minutes to roughly two, with similar accuracy.

For example, if an agent makes 20 sequential requests and each round trip adds 100 milliseconds of network latency, it spends two seconds just waiting for data to travel back and forth. Inference time comes on top of that.

What I find particularly interesting about Skydive is how much the experience of working with an agent changes when we can give it instructions, watch it carry them out and intervene as it works. In this case, the improvement came from optimising the execution architecture around a model that could already perform those tasks.

## The economics of inference

Once a model can perform a task correctly, getting it to do so ten times faster at a tenth of the cost can have far greater practical implications than improving its reasoning ability.

Of course, these two improvements can follow different paths. We can reduce the time it takes to complete a task by allocating more computing resources to it and end up paying more per inference. Cost becomes particularly important when we bring these capabilities to devices that need to assess their surroundings continuously.

A device running one inference per second performs more than 31 million inferences a year. For a manufacturer with a million devices in the field, even a small change in the cost per inference adds up over the lifetime of the product.

In this scenario, one advantage of working within a narrowly defined domain is that we can develop specialised models with considerably lower hardware requirements. We can then compare the cost of running an inference service in the cloud for years with the cost of equipping the device to run the model locally, including the energy it consumes.

I believe these two trends, more efficient inference and greater domain specialisation, will usher in the next major technological cycle in AI: the Artificial Intelligence of Things (AIoT).

## From IoT to AIoT

The Internet of Things has enabled us to connect physical devices, collect data on how they operate and control them remotely. Predefined rules or external processing systems still determine much of their behaviour.

Embedding specialised AI models directly in these devices would allow them to make some of the decisions we currently delegate to external systems.

Take an industrial machine. We could develop a specialised model using its technical documentation, mechanical design and failure history, along with operating patterns from thousands of machines made by the same manufacturer.

The model could interpret sensor data, identify vibration patterns that signal an impending component failure and adjust certain operating parameters within predefined guardrails.

For me, it’s essential that the machine can make these assessments and decisions independently, without relying on a stable internet connection or the availability of an external inference service. If a machine is designed to operate for fifteen years, its ability to detect a fault should be available for those same fifteen years.

Robotics is probably one of the fields where this autonomy will have the greatest impact, because robots also need to respond continuously to changes in their surroundings.

A warehouse robot could run several small models locally, each specialising in tasks such as recognising goods, interpreting instructions or planning routes. If it encounters a pallet blocking an aisle, it could identify the obstacle and calculate an alternative route. Deterministic control and safety systems would still limit the movements it can make.

In this example, the robot has all the information it needs to solve its immediate problem. Other robots, however, may need to travel down the same aisle in the next few minutes. This is where connectivity between devices becomes particularly useful.

## An architecture for distributed intelligence

If the robot reports the obstruction to the system coordinating the warehouse, that system can reroute the other robots before they reach the aisle. The scope of each decision depends on the information available to each component. In [The Amazon Hypothesis](/en/the-amazon-hypothesis/) I look at the implications for employment when a company like Amazon deploys robotics at scale.

From an architectural perspective, I picture an ecosystem organised into three tiers.

- **Cloud.** Foundation models and training infrastructure would allow the manufacturer to draw on knowledge acquired across multiple sites to develop, validate and distribute specialised models.
- **Edge.** Systems deployed in the warehouse would have an overview of the site and could coordinate the fleet based on each robot’s workload and availability.
- **Device.** Each robot would run the models it needs to interpret its surroundings and carry out its assigned tasks independently.

What I find most interesting about this architecture is that it lets us decide which information is worth sharing. The rest of the fleet only needs to know which aisle is blocked. The manufacturer may want to investigate the circumstances in which its robots struggle to recognise certain obstacles.

## The value of domain knowledge

The ability to draw on that experience to improve the performance of every device has interesting implications for manufacturers and, more broadly, for how value is distributed across the AI industry.

Today, much of the investment goes into developing foundation models and building the infrastructure needed to train and run them. As these models become capable enough for a growing range of applications, I think some of the value will shift towards domain knowledge and the ability to turn it into efficient, specialised models.

Returning to the industrial machine, a manufacturer with decades of experience and thousands of machines in the field can match the data its sensors recorded before a failure with the technician’s diagnosis and the repair that ultimately fixed the problem.

If the manufacturer can incorporate that knowledge into a specialised model, a machine that has been operating for ten years could get better at predicting failures thanks to lessons learned at other sites, including those that came online long after the machine was built.

This opens up interesting possibilities for manufacturers’ business models. It also raises a technical issue that I find particularly relevant. Each new version of the model will have to work within the memory, processing and power limits of the hardware the customer bought years earlier.

## A parallel with the history of computing

These hardware constraints remind me of the history of computing. Computing power was initially concentrated in large mainframes. Personal computers made it possible to distribute that power, and subsequent advances in electronics made it practical to embed it in vehicles, household appliances and industrial machinery.

For an appliance manufacturer, putting a processor in a washing machine depended on finding one that could handle the machine’s functions at a size, power consumption and cost that made sense for the product.

I think AI could follow a similar path. Distillation and quantisation can reduce the resources required to run certain models. Together with domain specialisation and advances in low-power inference hardware, they could make it practical to embed these models in devices that rely on an external service today.

## Conclusion

We don’t know where technology is heading, but technological cycles tend to follow familiar patterns. If AI follows a path similar to that of computing, I think that after decades of distributing computing power, we’ll begin to distribute reasoning capabilities too.

---

Reference: OpenAI, [*Meet Skydive*](https://openai.com/index/meet-skydive/), 14 December 2026.
