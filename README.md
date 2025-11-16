# Task Management Web Application – Midterm Project Report  

A web-based task management system built to help users organize, prioritize, and track their daily tasks efficiently.  
Created for the ITC4214  Internet Programming course.

---

## Table of Contents
- [Introduction](#introduction)
- [Description of the Task Allocation System](#description-of-the-task-allocation-system)
- [Coding Decisions and Implementation Details](#coding-decisions-and-implementation-details)
  - [Tasks Page Design](#tasks-page-design)
  - [Latest-activity-section](#latest-activity-section)
  - [Analytics Page and Data Visualization](#analytics-page-and-data-visualization)
- [GitHub Repository Link](#github-repository-link)
- [Lighthouse Performance Review and Reflection](#lighthouse-performance-review-and-reflection)
- [Personal Reflection](#personal-reflection)

---

##  Introduction
This project involved the development of an interactive and responsive task management web application named **dimitrisss WAF**. The aim of the application is to support users in organizing their workload by allowing them to document, update, prioritize, and complete tasks through a structured and intuitive interface. The application also integrates key web development practices including data persistence, accessibility compliance, and mobile-first responsiveness.

---

##  Description of the Task Allocation System
Users can create tasks with essential information including a title, description, priority, and due date. Each task is stored persistently using the browser’s `localStorage`, allowing the dataset to remain intact across sessions. Tasks can be marked as completed, edited, removed, sorted, and filtered based on their urgency level and status.  

A dynamic summary display informs users of their progress by showing counts of total, pending, and completed tasks, enabling easy progress monitoring.

---

##  Coding Decisions and Implementation Details

###  Tasks Page Design
The Tasks page was developed with **jQuery-driven DOM manipulation** to comply with project requirements. Data and UI remain synchronized in real-time whenever task modifications occur. Editing functionality is achieved using a **Bootstrap modal**, helping maintain a smooth user experience. A modular JavaScript approach enhances maintainability and avoids repetition.

---

###  Latest Activity Section
The Home page includes a **Latest Activity** feature that logs critical task interactions such as creation, updates, deletions, and status changes. These entries are stored in `localStorage` and displayed in reverse chronological order, promoting user awareness of recent actions while switching pages.

---

###  Analytics Page and Data Visualization
The Analytics page delivers visual insights using **Chart.js**. A bar chart represents pending vs. completed tasks, while a pie chart displays task priority distribution. These visuals promote user understanding of productivity trends and future workload demands.



---

##  Lighthouse Performance Review and Reflection
The application was evaluated using **Chrome Lighthouse** to ensure quality across four major categories: accessibility, SEO, performance, and best practices. The audit highlighted improvements that were applied to enhance the final user experience.  

These enhancements included the addition of ARIA labels for better support of assistive tools, implementation of proper meta descriptions to enhance web discoverability, and improvements to color contrast when dark mode is active.  

As a result, the updated application demonstrated significantly stronger Lighthouse scores, offering faster interactions and improved usability for all types of users.

---

##  Personal Reflection
The development of this project helped strengthen my understanding of client-side development, especially in maintaining state consistency across multiple interactive pages. Debugging asynchronous operations and updating UI elements dynamically required thoughtful planning and practical investigation.  

Integrating data visualization and conducting technical audits provided valuable experience in professional web design. This project also helped highlight the importance of accessibility and performance considerations in modern software engineering.  

Looking ahead, backend integration and secure login functionality would be the next step toward enabling multi-user support and database storage. Overall, the project served as an essential milestone in advancing my skills as a web developer.

