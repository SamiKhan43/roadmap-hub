# AI Fundamentals — Introduction to Artificial Intelligence

> **Module:** 01 — AI Fundamentals  
> **Lesson:** 01 — What Is Artificial Intelligence?  
> **Level:** Beginner  
> **Prerequisites:** None  
> **Estimated study time:** 45–60 minutes

---

## Learning objectives

By the end of this lesson, you should be able to:

- Explain artificial intelligence in your own words.
- Recognize tasks that AI systems can perform.
- Distinguish AI from ordinary rule-based automation.
- Explain the relationship between AI, machine learning, and deep learning.
- Describe the basic history of AI.
- Distinguish narrow AI, artificial general intelligence (AGI), and artificial superintelligence (ASI).
- Identify realistic capabilities and limitations of today's AI systems.

---

# 1. What is Artificial Intelligence?

**Artificial Intelligence (AI)** is a field of computer science concerned with building computer systems that can perform tasks that normally require abilities associated with human intelligence.

These abilities can include:

- Learning from information.
- Recognizing patterns.
- Understanding or processing language.
- Identifying objects in images.
- Solving problems.
- Making predictions or recommendations.
- Planning and selecting actions.

For example, an email service can use AI to identify spam, a map application can estimate traffic and suggest a route, and a language model can generate an answer to a question.

There is no single definition that covers every AI system. Some systems learn from data, while others use rules, search, logic, or a combination of techniques.

### A simple definition

AI is the field of creating computer systems that can use information to make predictions, recommendations, decisions, or generate content for a particular task.

**Important:** AI does not automatically mean that a computer thinks, understands, or feels exactly like a human. A system may produce an intelligent-looking result without having human experiences or consciousness.

---

# 2. What makes a system an AI system?

A useful way to understand AI is to look at what a system does.

An AI system commonly:

1. **Receives input:** It gets information such as text, images, audio, sensor readings, or other data.
2. **Processes information:** It applies rules, a trained model, a search method, or other computational techniques.
3. **Produces an output:** It may return a prediction, classification, recommendation, generated response, or decision.
4. **May affect its environment:** Some systems only provide information; others can take an action through software or physical equipment.

### Example: Email spam detection

Imagine an email service receiving a new message.

- **Input:** The email's text, sender information, links, and other features.
- **Processing:** A spam-detection system examines the available information and looks for patterns associated with unwanted messages.
- **Output:** The system estimates whether the email is spam.
- **Result:** The email service may place the message in the spam folder.

The system is not required to understand the email as a person would. It performs a defined task using computational methods.

### Another example: A map application

A navigation system can use location information, road data, and traffic conditions to estimate journey times and recommend routes. Its output helps a person decide where to travel.

---

# 3. AI in everyday life

AI is already used in many products and services.

| Application | What AI may do |
|---|---|
| Email filtering | Classify messages as spam or legitimate. |
| Maps and navigation | Estimate traffic and recommend routes. |
| Recommendation systems | Suggest videos, music, or products based on patterns in activity. |
| Face and image recognition | Identify or classify objects and visual patterns. |
| Voice assistants | Process spoken requests and respond. |
| Translation tools | Convert text or speech between languages. |
| Chatbots | Interpret a message and generate a response. |
| Fraud detection | Identify transactions that appear unusual or suspicious. |

Not every feature in these products is necessarily AI. A single application can combine AI, ordinary software, databases, and manually written rules.

---

# 4. AI versus traditional programming

To understand AI, it helps to compare it with traditional rule-based programming.

## Traditional programming

In traditional programming, a developer writes instructions that tell a computer what to do.

**Basic idea:**

`Input + Explicit Rules → Output`

For example, a program that calculates a student's percentage follows a formula written by the developer:

`Percentage = (Obtained Marks / Total Marks) × 100`

The program does not need to learn how to calculate the percentage. The developer has already specified the rule.

## A machine-learning approach

In machine learning, a developer provides data and chooses a learning method. A training algorithm uses the data to produce a model that can recognize patterns.

**Basic idea:**

`Training Data + Learning Algorithm → Trained Model`

The trained model can then receive new input and produce a prediction.

For example, a spam classifier can be trained using examples of spam and legitimate emails. It learns patterns from those examples and uses them when classifying new messages.

### Main differences

| Traditional rule-based programming | Machine-learning approach |
|---|---|
| Developers explicitly write the rules. | A learning algorithm finds patterns in training data. |
| The program follows the instructions it was given. | The trained model produces outputs based on patterns it learned. |
| Useful when rules are clear and stable. | Useful when patterns are difficult to describe with fixed rules. |
| Changes often require developers to change the rules. | Improvements may involve better data, features, models, or training. |

**Important:** AI and traditional programming are not opposites. AI systems are still software built and operated using ordinary programming. Many real applications combine explicit rules with machine-learning models.

---

# 5. Relationship between AI, Machine Learning, and Deep Learning

These three terms are related, but they do not mean the same thing.

A useful simplified relationship is:

```text
Artificial Intelligence (AI)
│
└── Machine Learning (ML)
    │
    └── Deep Learning (DL)
```

## Artificial Intelligence (AI)

AI is the broad field concerned with building systems that perform tasks associated with intelligence.

It includes different techniques, such as search, logic, planning, rule-based systems, and machine learning.

## Machine Learning (ML)

Machine learning is a subfield of AI in which computers use data and learning algorithms to identify patterns and produce predictions or decisions without a developer writing every individual decision rule.

Example: Learning to classify emails using examples of spam and legitimate messages.

## Deep Learning (DL)

Deep learning is a subfield of machine learning that uses neural networks with multiple layers to learn patterns from data.

It is especially useful in areas such as image recognition, speech processing, and modern language models.

Example: A deep-learning model that identifies objects in photographs.

### Remember

- **AI:** The broader field.
- **ML:** A way of building AI systems by learning patterns from data.
- **DL:** A type of machine learning based on multi-layer neural networks.

Not every AI system uses machine learning, and not every machine-learning system uses deep learning.

We will study machine learning and deep learning in their own modules.

---

# 6. A brief history of Artificial Intelligence

AI did not begin with ChatGPT. Researchers have explored the idea of intelligent machines for many decades.

| Year / Period | Development |
|---|---|
| 1950 | Alan Turing published a paper exploring whether machines could demonstrate intelligent behaviour. It introduced what became known as the Turing Test. |
| 1955 | John McCarthy and other researchers proposed the Dartmouth Summer Research Project on Artificial Intelligence. The proposal helped establish the name "artificial intelligence." |
| 1956 | The Dartmouth workshop took place. It is widely regarded as a foundational event in AI as a research field. |
| 1960s–1970s | Researchers developed early programs for problem-solving, language processing, and other AI tasks. Progress was limited by computing power, data, and the difficulty of the problems. |
| 1970s–1990s | Periods of reduced funding and expectations became known as AI winters. |
| 1980s | Expert systems, which used knowledge and rules to solve specific problems, became commercially important. |
| 1997 | IBM's Deep Blue defeated world chess champion Garry Kasparov in a match. |
| 2010s | Larger datasets, improved computing hardware, and advances in neural networks helped deep learning achieve major results. |
| 2017 | The research paper "Attention Is All You Need" introduced the Transformer architecture, which later became central to many language models. |
| 2020s | Generative AI systems became widely used for generating text, images, audio, code, and other content. |

### Why did AI progress accelerate?

Several developments contributed:

- **More data:** Digital services produce and store large amounts of data.
- **More computing power:** GPUs and other hardware made large-scale computation more practical.
- **Better algorithms:** Researchers developed improved methods for training and using models.
- **More investment and research:** Universities, companies, and governments increased work in AI.

AI progress did not happen because of one invention. It developed through decades of research and engineering.

---

# 7. Types of AI by capability

AI is often described using three categories based on the range of tasks a system could perform.

## 7.1 Artificial Narrow Intelligence (ANI)

Artificial Narrow Intelligence refers to AI designed to perform a limited task or a defined group of tasks.

Examples include:

- Email spam detection.
- Product recommendation systems.
- Face recognition.
- Chess-playing programs.
- Voice recognition systems.

A narrow AI system can perform its intended task very well, but that does not mean it can automatically perform unrelated tasks.

**Status:** The AI systems widely used today are examples of narrow AI, including modern generative AI tools.

## 7.2 Artificial General Intelligence (AGI)

Artificial General Intelligence describes a proposed kind of AI that could learn, understand, and perform a broad range of intellectual tasks at a level comparable to human capability, including adapting to unfamiliar tasks.

AGI is a research goal and a subject of debate. There is no universally accepted test for it, and current AI systems should not simply be labelled AGI because they can perform many different tasks.

**Status:** AGI has not been established as an achieved technology.

## 7.3 Artificial Superintelligence (ASI)

Artificial Superintelligence describes a hypothetical AI that would exceed human intellectual abilities across virtually all relevant areas.

It is a theoretical concept used in discussions about possible future AI. It is not an existing technology.

### Comparison

| Type | Meaning | Current status |
|---|---|---|
| ANI | Performs specific tasks or a limited range of tasks. | Exists today. |
| AGI | Would perform a broad range of intellectual tasks with general ability. | Not established as achieved. |
| ASI | Would exceed human intellectual abilities across nearly all areas. | Hypothetical. |

**Exam and discussion point:** A chatbot that can write, summarize, translate, and answer questions is not automatically AGI. A wide range of features does not by itself prove human-level general intelligence.

---

# 8. Common misconceptions about AI

### Misconception 1: AI and robots are the same thing.

**Reality:** AI is software and computational technology. A robot is a physical machine. A robot may use AI, but many AI systems have no physical body, and many robots operate without advanced AI.

### Misconception 2: Every computer program is AI.

**Reality:** A program that follows fixed instructions is not automatically AI. AI generally involves techniques intended to perform tasks such as learning, pattern recognition, reasoning, prediction, or decision-making.

### Misconception 3: AI always learns by itself.

**Reality:** Many AI models are trained using carefully prepared data and human-designed methods. Some systems can be updated or adapted, but a deployed model does not necessarily learn from every interaction.

### Misconception 4: AI always gives correct answers.

**Reality:** AI systems can make mistakes, produce unreliable predictions, or generate convincing but incorrect information. Their outputs need to be evaluated.

### Misconception 5: AI understands the world exactly like a human.

**Reality:** A system can process language, identify patterns, and generate useful responses without having human consciousness, feelings, or experiences.

---

# 9. What AI can and cannot do

AI can be useful for:

- Finding patterns in large datasets.
- Classifying information.
- Making predictions based on available data.
- Generating text, images, audio, and code.
- Supporting decision-making.
- Automating parts of complex workflows.

However, AI systems have limitations:

- They can produce incorrect or misleading outputs.
- Their performance depends on the task, data, and design.
- They may reflect bias present in their training data.
- They may struggle with unfamiliar situations.
- Some systems are difficult to interpret or explain.
- They do not automatically know whether an answer is true.

AI should be treated as a technology whose results need suitable testing and human judgement, especially in important decisions.

---

# 10. A simple way to think about AI

Consider a photo application that can identify cats.

1. Developers collect and prepare many labelled images.
2. A machine-learning algorithm uses those examples during training.
3. Training produces a model that has learned visual patterns.
4. The application gives a new image to the model.
5. The model produces a prediction, such as "cat" or "not cat."

This example introduces several ideas that we will study later:

- **Data:** The examples used during training.
- **Algorithm:** The method used to learn patterns.
- **Model:** The result produced by training.
- **Inference:** Using the trained model to make a prediction on new input.

Do not worry about the technical details yet. Those concepts belong in the next lesson, **How AI Works**.

---

# 11. Key terms to remember

| Term | Meaning |
|---|---|
| Artificial Intelligence (AI) | The field of creating systems that perform tasks associated with intelligence. |
| Algorithm | A defined procedure or set of steps used to solve a problem. |
| Data | Information used by a computer system. |
| Model | A computational representation that can produce outputs from input. |
| Machine Learning (ML) | A field of AI in which systems learn patterns from data. |
| Deep Learning (DL) | A type of machine learning based on multi-layer neural networks. |
| Training | The process of using data and a learning method to build or adjust a model. |
| Inference | Using a trained model to produce an output for new input. |
| ANI | AI designed for specific tasks. |
| AGI | A proposed AI with broad, general intellectual capabilities. |
| ASI | A hypothetical AI that greatly exceeds human intellectual abilities. |
| Generative AI | AI that generates content such as text, images, audio, or code. |

---

# 12. Check your understanding

Try answering these questions in your own words before looking back at the lesson.

1. What is Artificial Intelligence?
2. Give four examples of AI used in everyday life.
3. How is traditional rule-based programming different from machine learning?
4. Explain the relationship between AI, machine learning, and deep learning.
5. Who proposed the Dartmouth workshop, and why is 1956 important in AI history?
6. What is Artificial Narrow Intelligence? Give two examples.
7. What is the difference between AGI and ASI?
8. Why is a modern chatbot not automatically considered AGI?
9. Can a robot exist without AI? Explain.
10. Mention three limitations of current AI systems.

## Short practical activity

Think about three applications you use regularly, such as a map, email service, or video platform.

For each one, write:

- What information does it receive?
- What does it produce?
- What task might AI help it perform?
- Could the application also use ordinary programmed rules?

The goal is to learn to recognize AI in real systems rather than assuming every automated feature is AI.

---

# 13. Further learning resources

Use these resources to reinforce the lesson. You do not need to read every source before moving forward.

1. [Elements of AI — Introduction to AI](https://www.elementsofai.com/)  
   A free beginner-friendly course created by MinnaLearn and the University of Helsinki. Recommended as the primary supplementary course.

2. [Stanford HAI — What Is Artificial Intelligence?](https://hai.stanford.edu/ai-definitions/what-is-artificial-intelligence-ai)  
   A concise explanation of AI and its capabilities.

3. [IBM — What Is Artificial Intelligence?](https://www.ibm.com/think/topics/artificial-intelligence)  
   A broader introduction to AI, its applications, and related technologies.

4. [OECD — How Artificial Intelligence Works](https://oecd.ai/en/inside-artificial-intelligence)  
   An explanation of AI systems in terms of inputs, operational logic, and outputs.

5. [NIST — Artificial Intelligence Glossary](https://csrc.nist.gov/glossary/term/artificial_intelligence)  
   A technical reference for AI terminology and definitions.

---

# Lesson summary

Artificial Intelligence is a field of computer science focused on creating systems that can perform tasks associated with human intelligence. AI systems may use rules, search, logic, machine learning, or combinations of these techniques.

Machine learning is a subfield of AI, and deep learning is a subfield of machine learning. Today's widely deployed AI systems are generally narrow AI, even when they can perform many different tasks. AGI and ASI describe broader capabilities that remain unestablished or hypothetical.

The most important idea from this lesson is that **AI is not one single technology or product. It is a broad field made up of different methods, systems, and applications.**

## Next lesson

**How AI Works**

We will explore:

- What an AI model is.
- What training means.
- What inference means.
- How datasets are used.
- What parameters are.
- How data becomes a model that can produce predictions or responses.
