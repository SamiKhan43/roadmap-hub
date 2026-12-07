# Roadmap Hub – Project Case Study

**Project:** Roadmap Hub  
**Website:** https://samikhan43.github.io/roadmap-hub/  
**GitHub:** https://github.com/SamiKhan43/roadmap-hub

## 1. Project Background

I created Roadmap Hub because I wanted a better way to learn software development.

When learning programming independently, finding resources is usually not the biggest problem. There are plenty of tutorials, documentation websites, courses, and roadmaps available online. The real difficulty is figuring out where to start, what to learn next, and how different concepts connect.

For example, someone interested in backend development might find roadmaps covering Python, SQL, databases, APIs, authentication, networking, and system design. But knowing these topics exist does not explain how to learn them or how much to understand before moving forward.

I wanted to build something that would make this process easier: one place where learning paths are organized, topics are explained, and learners can practise what they study.

That was the idea behind Roadmap Hub.

## 2. Problem Identification

The main problem I wanted to solve was the lack of direction in self-learning.

A lot of people start learning a programming language or framework without having a clear idea of what they should study next. They move between tutorials, watch different videos, read documentation, and sometimes spend more time searching for resources than actually learning.

The problem becomes bigger when studying a field like backend development because it involves several connected subjects.

For example, learning FastAPI is not just about learning its syntax. It also helps to understand HTTP, Python, databases, SQL, authentication, and how web servers work.

Some of the main problems I identified were:

- Not knowing which topics to learn first.
- Having to search across multiple websites for explanations and examples.
- Finding roadmaps that list topics but do not explain them.
- Understanding code without knowing how it works internally.
- Having limited opportunities to practise after studying a topic.
- Losing track of what has already been studied.

Existing resources are useful, but they often focus on only one part of the learning process. I wanted to bring those parts together.

## 3. Challenges and Pain Points

While learning software development, I noticed a few recurring difficulties.

**Finding the right learning sequence**

There are so many technologies and concepts that it is difficult to decide what is important and what can be learned later.

**Switching between different resources**

A single topic might require reading documentation, watching a tutorial, finding code examples, and looking for exercises on different websites.

**Understanding concepts beyond syntax**

Learning how to write code is important, but understanding why it works and how it is used in real applications is equally important.

**Connecting different subjects**

Many programming concepts depend on knowledge from other areas. Without understanding the fundamentals, advanced topics can become confusing.

**Keeping track of progress**

When learning multiple subjects independently, it is easy to forget which topics have been completed and which still need attention.

These were the kinds of problems I wanted Roadmap Hub to address.

## 4. Proposed Solution

I decided to build a website where learning paths and their educational material would be available in one place.

Instead of only showing a list of topics, Roadmap Hub provides explanations and practical material for individual topics.

The main idea was to make each roadmap follow a logical learning sequence.

The platform includes:

- **Learning roadmaps:** Subjects are divided into levels and smaller topics.
- **Topic explanations:** Individual lessons explain concepts with examples and technical details.
- **Practice challenges:** Questions and exercises help learners test their understanding.
- **Hints and solutions:** Learners can get help when they struggle with a challenge.
- **Milestone projects:** Practical projects give learners an opportunity to apply what they have studied.
- **Progress tracking:** Completed topics can be marked and tracked.
- **Setup guides:** Instructions for setting up development tools and environments.
- **Architecture library:** Deeper explanations of how technologies and systems work internally.

The intention was to make the website useful throughout the learning process, not just at the beginning when someone is choosing a roadmap.

## 5. Solution Architecture

One of the important decisions was how to organize the application and its content.

I wanted to avoid maintaining every roadmap page manually because the project would become difficult to manage as more learning paths were added.

I chose a static website architecture using HTML, CSS, and JavaScript, with JSON files for roadmap content.

The application is divided into a few main parts:

**Frontend**

The frontend handles the website interface, roadmap navigation, lesson views, search, and interactive features.

**Content management**

Roadmap topics are stored in separate JSON files. This keeps the educational content separate from the HTML presentation.

**Build system**

A Python script reads the JSON files and generates the corresponding HTML roadmap pages.

**Progress tracking**

The website uses browser localStorage to save progress for users who do not sign in.

**Authentication and cloud storage**

Supabase provides optional authentication and cloud-based progress storage for signed-in users.

**Hosting**

The website is hosted using GitHub Pages, so it does not require a dedicated server to serve its static pages.

## 6. Implementation

I used technologies that allowed me to keep the application relatively simple while still supporting its main features.

| Technology | How it is used |
|---|---|
| HTML5 | Website structure |
| CSS3 | Layout and styling |
| JavaScript | Navigation and interactive features |
| Tailwind CSS | Interface styling |
| Lucide | Icons |
| JSON | Roadmap content |
| Python 3 | Generating roadmap pages |
| localStorage | Saving local learning progress |
| Supabase | Authentication and cloud progress |
| PostgreSQL | Database for user-related data |
| GitHub Actions | Checking content and generated pages |
| GitHub Pages | Hosting the website |

### Important Development Decisions

**Why use JSON for roadmap content?**

Writing every topic directly in HTML would make the project difficult to maintain. With JSON, I can keep each topic in a separate file and use the same structure across different roadmaps.

**Why build a Python generation script?**

Instead of manually creating every roadmap page, I created a script that generates HTML from the source content. This makes adding new learning paths easier and avoids repeating the same page structure.

**Why not use a backend for everything?**

Most of the website is educational content, which does not need a backend server. A static website is easier to host and maintain. I added Supabase only for features that actually need accounts and cloud storage.

**Why support local progress tracking?**

I did not want users to create an account just to explore the website and track their learning. They can use local progress tracking without signing in.

## 7. Results and Impact

Roadmap Hub has developed into a collection of learning paths and technical resources covering different areas of software development.

It currently includes roadmaps for:

- SQL
- PostgreSQL
- FastAPI
- Authentication and Authorization
- Backend Engineering
- HTTP
- Networking Protocols
- Data Structures and Algorithms
- Redis
- Git and GitHub

It also includes setup guides and an architecture library.

The main improvement is that learners no longer have to rely on a roadmap simply to identify topics and then start searching elsewhere for every explanation.

They can follow a learning path, open individual lessons, work through examples, attempt challenges, and track their progress on the same website.

The project has also given me practical experience in frontend development, application architecture, content organization, automation, authentication, database integration, and deployment.

## 8. Future Improvements

Roadmap Hub is still an ongoing project. There are several things I would like to improve.

- **More learning paths:** Add subjects such as artificial intelligence, machine learning, operating systems, and computer science fundamentals.
- **Better progress tracking:** Improve the dashboard and provide a clearer overview of completed learning paths.
- **Cross-device synchronization:** Make it easier to continue learning from different devices using an account.
- **More practical exercises:** Add additional challenges and interactive examples.
- **Better architecture content:** Expand explanations of how databases, operating systems, web servers, and other technologies work internally.
- **Community contributions:** Make it easier for other developers to suggest corrections and contribute new learning material.
- **Improved learning recommendations:** Help learners decide which roadmap or topic to study next.

## 9. Conclusion

Roadmap Hub started with a simple idea: learning software development should not require constantly searching for what to learn next and where to find the right material.

I wanted to create a place where learning paths were organized, concepts were explained, and practical exercises were available alongside the lessons.

Building it also taught me that creating a useful learning platform involves more than designing pages. I had to think about how content should be stored, how pages should be generated, how progress should be saved, and how the application could grow without becoming difficult to maintain.

I chose a static-first approach because it suited the project's requirements, used JSON to manage educational content, and built a Python script to generate roadmap pages.

Roadmap Hub is still growing, but its original purpose remains the same: **make learning software development more organized by bringing learning paths, explanations, practical examples, and progress tracking together in one place.**
