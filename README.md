# todo-list-TOP

A todo list app built with HTML, CSS and JavaScript. You can organise tasks into projects, set due dates and priorities, mark tasks as done, and your tasks are still there when you come back.


## Features

- A default project that tasks go into, plus the ability to create your own projects.
- Add a task with a title, description, due date and priority (all fields are required).
- View all tasks, or only the tasks in one project.
- Click a task to expand it and see its details, then edit or delete it.
- Mark a task as completed with a checkbox.
- A coloured bar on each task shows its priority.
- Dates are formatted with date-fns.
- Tasks and projects are saved in the browser, so they survive a page reload.

## How it works

- Tasks are created with a `Task` class and projects with a `Project` class. All tasks live in one list, and each task stores the `projectId` of the project it belongs to. A project's tasks are found by filtering that list.
- The app keeps one variable that says which screen you are on (home, all tasks, or a project), and a `render()` function draws the page from it. Handlers change the data or that variable and then call `render()`.
- Application logic (tasks, projects, storage) is kept in separate modules from the code that draws things on the page.
- Cards and buttons carry ids in `data-` attributes, and clicks are handled with event delegation on the document, since most elements are created dynamically.
- A small storage module saves the task and project lists to `localStorage` as JSON and loads them when the app starts. If the stored data is damaged, the app falls back to an empty list instead of crashing.
- The default project is created by the code each time, so it is not saved.

## Technologies

- HTML
- CSS
- JavaScript (ES modules)
- webpack
- date-fns

## Notes

This project is part of the Odin Project curriculum. The hardest parts for me were getting a form to remember which project it was opened from, which led to keeping one "current view" variable and redrawing from it, and working out how `localStorage` interacts with the default project and with JSON (which only stores data, not methods).

## Known limitations

- Data is stored in your browser only, so it is not shared between devices.
- Projects can't be renamed or deleted yet, and tasks can't be moved to another project.
- Notes and checklists are not included.
- Expanding a task is done with a mouse click only.
