const processLessons = [
    {
        title: "What Is an Operating System?",
        duration: "7 min",
        intro: "An operating system is the main software that helps your apps use the computer. Windows, macOS, Linux, Android, and iOS are operating systems.",
        sections: [
            {
                heading: "Think of the computer as a busy kitchen",
                paragraphs: [
                    "Imagine several cooks (apps) working in one kitchen. They need the stove, ingredients, and counter space, but there is only one kitchen. Someone has to decide who can use each thing and when.",
                    "The operating system does that coordinating job for a computer. It gives apps time on the processor, memory to work in, and ways to use the screen, keyboard, files, and internet.",
                    "Without an operating system, every app would need to know how to control every kind of hardware by itself. That would make apps much harder to build and use."
                ],
                diagram: ["Apps ask for help", "Operating system coordinates", "Computer hardware does the work"]
            },
            {
                heading: "What does it do when you open an app?",
                paragraphs: [
                    "When you open a game, for example, the operating system loads it, gives it some memory, lets it use the processor, and sends its pictures to the screen. It also keeps the game from freely changing another app's private data.",
                    "The operating system is not the same as an app. The game is one of the programs being managed; the operating system is the manager that helps all programs share the computer."
                ],
                callout: {
                    title: "Remember it this way",
                    text: "An operating system is the computer's resource manager: it helps apps use hardware without each app having to manage the whole machine."
                }
            },
            {
                heading: "Kernel and user space, in plain language",
                paragraphs: [
                    "The kernel is the most privileged, central part of the operating system. Ordinary apps run with fewer privileges in an area commonly called user space.",
                    "If an app needs something protected, such as reading a file or creating a process, it asks the kernel through a system call. This is like asking the kitchen manager for access instead of walking into a locked storeroom."
                ]
            }
        ],
        question: "You open a music app and it needs to play sound. Who coordinates the app's access to the computer's audio hardware?",
        options: ["The operating system", "The music file", "The keyboard", "The app's icon"],
        answer: 0,
        explanation: "The operating system manages access to hardware such as speakers and provides apps with a controlled way to use it."
    },
    {
        title: "Program vs Process",
        duration: "7 min",
        intro: "A program is a set of instructions saved on your computer. A process is what you get when the computer starts running those instructions.",
        sections: [
            {
                heading: "A recipe and a cooking session",
                paragraphs: [
                    "A recipe written on paper is like a program: it contains instructions, but it is not cooking anything by itself.",
                    "When someone follows the recipe in a kitchen, that active cooking session is like a process. It has a current step, ingredients, and a particular result in progress.",
                    "In the same way, an app stored on a drive is a program. When you launch it, the operating system creates a running process and gives it memory and time on the processor."
                ],
                diagram: ["App saved on disk = program", "Launch the app", "Running app = process"]
            },
            {
                heading: "One program can have several processes",
                paragraphs: [
                    "If you open the same text editor twice, the computer may run two separate processes from the same program. One window can show one document while the other shows a different document.",
                    "Each process has its own current activity and resources. Closing one window does not always close the other because they can be separate running instances."
                ],
                callout: {
                    title: "The short version",
                    text: "Program means instructions stored for later. Process means those instructions are currently running."
                }
            },
            {
                heading: "What belongs to a process?",
                paragraphs: [
                    "A process has an identity number, the work it is currently doing, memory for its data, and resources such as open files. The operating system keeps track of these so it can pause, resume, or stop the process."
                ],
                bullets: [
                    "Its current place in the program",
                    "The data it is working with",
                    "Files or other resources it has opened",
                    "A process ID, which is like a temporary tracking number"
                ]
            }
        ],
        question: "You double-click a browser icon. What is the browser while it is saved on your drive, before you start it?",
        options: ["A program", "A running process", "A CPU core", "A file descriptor"],
        answer: 0,
        explanation: "Before it runs, the browser is a program stored on disk. Once started, it runs as one or more processes."
    },
    {
        title: "The Process Lifecycle",
        duration: "8 min",
        intro: "A process has a beginning, periods when it gets computer time or waits, and an end. This journey is called its lifecycle.",
        sections: [
            {
                heading: "Follow a simple example",
                paragraphs: [
                    "Suppose you click a calculator app. The operating system creates a process for it. The process waits briefly until the processor is available, runs when it gets a turn, and may wait again if it needs something.",
                    "When you close the calculator, its process finishes. The operating system then reclaims the resources that process was using."
                ],
                diagram: ["Created", "Ready for processor", "Running", "Waiting if needed", "Finished"]
            },
            {
                heading: "Why does it wait?",
                paragraphs: [
                    "A process may need to wait for a file to load, a key to be pressed, or data to arrive from the internet. While it waits, the processor can do useful work for another process.",
                    "When the event it was waiting for happens, the process can become ready to run again."
                ],
                callout: {
                    title: "Everyday comparison",
                    text: "A process is like a customer at a service desk: it may be waiting in line, being helped, waiting for paperwork, and then finished."
                }
            },
            {
                heading: "It is a cycle, not a straight line",
                paragraphs: [
                    "A process can get several short turns on the processor. It may run, pause so another process can run, then resume from where it stopped.",
                    "This switching happens so quickly that it can look like many apps are running at once, even when they are sharing a small number of processor cores."
                ]
            }
        ],
        question: "A video player pauses while waiting for more internet data. What is its process doing?",
        options: ["Waiting for an event", "Finished forever", "Being deleted", "Turning into a program file"],
        answer: 0,
        explanation: "It is waiting for data. When the data arrives, it can become ready to run again."
    },
    {
        title: "Process States",
        duration: "8 min",
        intro: "A process state is a short label for what the process is doing right now: starting, ready, running, waiting, or finished.",
        sections: [
            {
                heading: "The five common states",
                table: {
                    headers: ["State", "Plain meaning", "Example"],
                    rows: [
                        ["New", "The process is being started", "You just opened an app"],
                        ["Ready", "It can run, but is waiting for a turn", "It is in line for the processor"],
                        ["Running", "The processor is doing its instructions now", "The app is calculating"],
                        ["Waiting", "It needs an event before it can continue", "It is waiting for a file to load"],
                        ["Terminated", "The process has ended", "You closed the app"]
                    ]
                }
            },
            {
                heading: "Ready is not the same as waiting",
                paragraphs: [
                    "A ready process has everything it needs except a turn on the processor. Think of it as a customer standing in the checkout line.",
                    "A waiting process is not in that line yet because it needs something else first, such as a file, a network response, or a button press. It is like a customer who has stepped aside to find their wallet."
                ],
                callout: {
                    title: "The important difference",
                    text: "Ready means 'I can run; give me processor time.' Waiting means 'I cannot continue until something happens.'"
                }
            },
            {
                heading: "A process changes states",
                paragraphs: [
                    "The operating system moves processes between states. For example, a ready process becomes running when it gets a turn. A running process may become waiting when it requests data, then return to ready after that data arrives."
                ],
                diagram: ["Ready", "gets a turn", "Running", "needs data", "Waiting", "data arrives", "Ready"]
            }
        ],
        question: "A process has its data and is able to run, but another app is using the processor. Which state is it in?",
        options: ["Ready", "Waiting", "Terminated", "New"],
        answer: 0,
        explanation: "It is ready: it can run, but must wait for its turn on the processor."
    },
    {
        title: "Process Creation",
        duration: "8 min",
        intro: "Process creation is how the operating system starts a new running task and prepares the resources it needs.",
        sections: [
            {
                heading: "What happens when you open an app?",
                paragraphs: [
                    "You click a browser icon. The operating system finds the browser program, creates a new process, gives it an identity, prepares memory, and starts its instructions.",
                    "The process might also receive settings from the app that started it, such as which folder it should use or where to show its output."
                ],
                diagram: ["You open an app", "Operating system prepares it", "New process begins running"]
            },
            {
                heading: "Parent and child: who started whom?",
                paragraphs: [
                    "If one running process starts another, the starter is called the parent and the new one is called the child. For example, a command window can start a text editor; the command window is the parent for that launch.",
                    "This is a relationship between running tasks. It does not mean the child is a smaller or less important program."
                ],
                callout: {
                    title: "Technical note",
                    text: "Operating systems use different creation mechanisms. On Unix-like systems you may hear about fork() and exec(); on Windows, CreateProcess(). The beginner-level idea is simply: the OS sets up a new running process."
                }
            },
            {
                heading: "Why create a separate process?",
                paragraphs: [
                    "Separate processes can run different programs without mixing all of their private data together. If a browser starts a helper process for a tab or task, a problem in one part may be less likely to stop everything else.",
                    "Using extra processes also has a cost: each one needs operating-system bookkeeping and some resources."
                ]
            }
        ],
        question: "When you open an app, what does the operating system create so the app can run?",
        options: ["A process", "A new CPU", "A second hard drive", "A keyboard driver for every button"],
        answer: 0,
        explanation: "The operating system creates a process, prepares its resources, and starts the program's instructions."
    },
    {
        title: "Process Termination",
        duration: "8 min",
        intro: "Process termination means a running process has stopped. The operating system cleans up its resources and may tell another process how it ended.",
        sections: [
            {
                heading: "How can a process end?",
                paragraphs: [
                    "A process may finish its task normally, such as a calculator completing a calculation. It may also encounter an error, be closed by you, or be stopped by the operating system.",
                    "When a command finishes, it can return an exit status: a small result that tells the program or command window whether the task succeeded. Conventionally, zero often means success and a non-zero value often indicates a problem."
                ],
                diagram: ["Process is running", "Finishes or is stopped", "Operating system cleans up"]
            },
            {
                heading: "What cleanup means",
                paragraphs: [
                    "The operating system releases the process's memory and closes resources that belong only to it. This makes those resources available for other work.",
                    "The process that started it may collect its final status. On Unix-like systems, if that status is not collected yet, the finished process can briefly appear as a zombie. It is not still running; it is waiting for its parent to collect the result."
                ],
                callout: {
                    title: "Do not confuse the terms",
                    text: "A terminated process has stopped running. A zombie is already finished; the system is only keeping a small record until its exit result is collected."
                }
            }
        ],
        question: "A command returns an exit status of zero. What does that usually tell the person who ran it?",
        options: ["The command completed successfully", "The computer has zero memory", "The process is still waiting", "The app became a file"],
        answer: 0,
        explanation: "By common convention, zero indicates success; non-zero values usually signal an error or other outcome."
    },
    {
        title: "Process Isolation",
        duration: "8 min",
        intro: "Process isolation gives each running program boundaries, so one app cannot normally reach into another app's private memory.",
        sections: [
            {
                heading: "Separate rooms in the same building",
                paragraphs: [
                    "Imagine each app working in its own room. The operating system controls the doors. A notes app can use its own papers, but it cannot simply walk into the banking app's room and read its private information.",
                    "Computers create similar boundaries around processes. Each process is given its own view of memory, and the operating system checks requests to use files and devices."
                ],
                diagram: ["App A's private space", "Operating system checks access", "App B's private space"]
            },
            {
                heading: "Why isolation is useful",
                bullets: [
                    "A mistake in one app is less likely to corrupt another app's memory.",
                    "Apps can be given different permissions for files and devices.",
                    "The operating system can stop an app that behaves badly without always stopping the whole computer."
                ],
                callout: {
                    title: "What the analogy leaves out",
                    text: "Isolation is not a perfect wall. Apps can share data when the operating system allows it, for example through a file, a message, or a shared-memory region."
                }
            },
            {
                heading: "Sharing must happen through a route",
                paragraphs: [
                    "If two apps need to cooperate, they use a controlled method such as a pipe, a network connection, or shared memory. The operating system helps set up or protect that route.",
                    "This is why a process cannot normally read another process's private memory just by guessing an address."
                ]
            }
        ],
        question: "Your music app should not be able to directly read a private document editor's memory. What computer concept helps enforce that boundary?",
        options: ["Process isolation", "Process scheduling", "An exit status", "A standard output stream"],
        answer: 0,
        explanation: "Process isolation separates processes' private memory and controls how they access shared resources."
    },
    {
        title: "Parent and Child Processes",
        duration: "7 min",
        intro: "A parent process is a running task that starts another task. The new task is called its child process.",
        sections: [
            {
                heading: "A simple example",
                paragraphs: [
                    "You type a command into a terminal to start a text editor. The terminal may start the editor as a child process. The terminal is the parent for that launch; the editor is its child.",
                    "The operating system records this relationship so processes can coordinate, especially when a child finishes."
                ],
                diagram: ["Terminal (parent)", "starts", "Text editor (child)"]
            },
            {
                heading: "What can a parent do?",
                paragraphs: [
                    "A parent can wait for a child to finish and collect its exit status. It may start several children to do separate jobs, or request that a child stop.",
                    "For example, a photo-editing app might start a helper process to export an image while the main app stays open."
                ],
                callout: {
                    title: "Important",
                    text: "Parent and child describe who started whom. A child process is still a full process with its own identity and execution."
                }
            },
            {
                heading: "When a parent exits",
                paragraphs: [
                    "A child can sometimes continue after its parent exits. The operating system then makes sure the child still has a system process that can track its eventual completion. The exact rules differ between operating systems."
                ]
            }
        ],
        question: "A terminal starts a text editor. Which process is the child in this example?",
        options: ["The text editor", "The terminal", "The operating system", "The CPU"],
        answer: 0,
        explanation: "The text editor is the child because the terminal started it."
    },
    {
        title: "Process Scheduling",
        duration: "9 min",
        intro: "Process scheduling is how the operating system chooses which ready process gets to use a processor next.",
        sections: [
            {
                heading: "Why does the computer need a scheduler?",
                paragraphs: [
                    "Many apps may want processor time at once, but each processor core can execute only a limited amount of work at a time.",
                    "The scheduler is like a fair turn-taking system. It chooses a ready process, lets it run for a while, and then may give another process a turn."
                ],
                diagram: ["Ready processes wait", "Scheduler chooses one", "Processor runs it"]
            },
            {
                heading: "There is no single perfect schedule",
                paragraphs: [
                    "For a video call, quick response matters: you want sound and picture to keep up. For a large background backup, finishing efficiently may matter more than responding instantly.",
                    "Operating systems balance goals such as responsiveness, fair turns, finishing useful work, and meeting deadlines for time-sensitive tasks."
                ],
                table: {
                    headers: ["Goal", "What it means in everyday use"],
                    rows: [
                        ["Responsiveness", "The app reacts quickly when you click"],
                        ["Fairness", "One process does not take every turn"],
                        ["Throughput", "The computer completes a lot of work"],
                        ["Deadline", "A time-sensitive task finishes on time"]
                    ]
                }
            },
            {
                heading: "What does preemptive mean?",
                paragraphs: [
                    "A preemptive operating system can pause a running process and give the processor to another one, then resume the first process later. This helps keep one app from holding the processor forever.",
                    "The pause is usually extremely short. The app continues from its saved place when it gets another turn."
                ],
                callout: {
                    title: "Remember",
                    text: "The scheduler chooses who runs next. It does not usually decide what the app's instructions mean; it decides when the app gets processor time."
                }
            }
        ],
        question: "A browser and music player are both ready to run. Which part of the operating system chooses who gets processor time next?",
        options: ["The scheduler", "The file name", "The keyboard", "The exit status"],
        answer: 0,
        explanation: "The scheduler selects among ready processes and assigns them processor time."
    },
    {
        title: "Context Switching",
        duration: "8 min",
        intro: "A context switch is when the computer pauses one process, remembers where it stopped, and resumes another process.",
        sections: [
            {
                heading: "A bookmark for computer work",
                paragraphs: [
                    "Imagine reading a book and answering the phone. You put a bookmark where you stopped, handle the call, and later return to that page.",
                    "The processor does something similar. Before changing tasks, the operating system saves the first process's important working details. Later, it restores those details so the process can continue."
                ],
                diagram: ["Save Process A's place", "Run Process B", "Restore Process A's place"]
            },
            {
                heading: "What does it remember?",
                paragraphs: [
                    "The computer saves details such as which instruction comes next and the values the process was using at that moment. These details are called the process's context.",
                    "Without saving this context, a process might resume at the wrong instruction or use incorrect values."
                ],
                callout: {
                    title: "Plain definition",
                    text: "A context switch is the save-and-restore work needed to change which process is using the processor."
                }
            },
            {
                heading: "Why not switch constantly?",
                paragraphs: [
                    "Switching lets the computer share processor time, but saving and restoring takes a little time too. The operating system aims to switch often enough for apps to feel responsive without wasting too much effort on switching."
                ]
            }
        ],
        question: "Why does the operating system save a process's context before switching to another process?",
        options: ["So the first process can continue from the right place later", "So the process becomes a file", "So the processor can be removed", "So memory is never used"],
        answer: 0,
        explanation: "Saving the context lets the operating system restore the process's working state when it gets another turn."
    },
    {
        title: "System Calls",
        duration: "9 min",
        intro: "A system call is a controlled way for an app to ask the operating system to do something the app cannot safely do by itself.",
        sections: [
            {
                heading: "Asking the building manager",
                paragraphs: [
                    "Imagine you work in an office and need a locked storage room. You ask the building manager rather than breaking the lock. The manager checks the request and opens the room if you are allowed.",
                    "Apps work in a similar way. An app asks the operating system to open a file, create a process, or send data over the network. The operating system checks and performs the protected work."
                ],
                diagram: ["App asks", "Operating system checks", "Requested work is done"]
            },
            {
                heading: "Why can't an app do everything itself?",
                paragraphs: [
                    "Apps run with limited privileges so a bug in one app cannot freely control the whole computer. The operating system has greater privileges and guards important resources.",
                    "The controlled request an app makes is called a system call. The name is technical, but the idea is simple: it is an official doorway from an app to an operating-system service."
                ],
                callout: {
                    title: "Not every function call is a system call",
                    text: "Adding two numbers inside an app is an ordinary calculation. Asking the operating system to read a disk file crosses into an operating-system service."
                }
            },
            {
                heading: "Common requests",
                bullets: [
                    "Open, read, or write a file",
                    "Start or stop a process",
                    "Ask for memory",
                    "Send or receive network data",
                    "Get the current time"
                ]
            }
        ],
        question: "An app wants to read a file from your drive. How does it normally request this protected service?",
        options: ["Through a system call", "By scheduling itself", "By changing its process ID", "By creating a CPU core"],
        answer: 0,
        explanation: "A system call lets the app ask the operating system to access a file on its behalf."
    },
    {
        title: "Signals",
        duration: "8 min",
        intro: "A signal is a small notification sent to a process to tell it that something happened or ask it to take action.",
        sections: [
            {
                heading: "A tap on the shoulder",
                paragraphs: [
                    "Imagine someone tapping your shoulder to get your attention. The tap does not contain a long explanation; it tells you that something needs your attention.",
                    "A computer signal works similarly. It can tell a process that the user pressed an interrupt key, that a child process finished, or that the process should stop."
                ],
                diagram: ["An event happens", "Operating system sends signal", "Process responds"]
            },
            {
                heading: "Some familiar Unix-like signals",
                table: {
                    headers: ["Signal", "Plain meaning"],
                    rows: [
                        ["SIGINT", "A request to interrupt, often from Ctrl+C in a terminal"],
                        ["SIGTERM", "A request to stop and clean up"],
                        ["SIGKILL", "A forceful stop that the process cannot handle itself"],
                        ["SIGCHLD", "A child process changed state or finished"],
                        ["SIGSEGV", "The process tried to access memory incorrectly"]
                    ]
                },
                callout: {
                    title: "A useful distinction",
                    text: "SIGTERM is like asking a program to close politely. SIGKILL is like forcing it to stop immediately; it cannot save work or clean up in response."
                }
            },
            {
                heading: "Signals are not messages for long data",
                paragraphs: [
                    "A signal usually tells a process that an event occurred. It is not meant to carry a large document or detailed conversation. For larger exchanges, processes use methods such as pipes, sockets, or message queues."
                ]
            }
        ],
        question: "You press Ctrl+C in a terminal to ask a running command to stop. What is commonly sent on Unix-like systems?",
        options: ["SIGINT", "SIGCHLD", "A file descriptor", "A context switch"],
        answer: 0,
        explanation: "Ctrl+C commonly sends SIGINT, an interrupt signal, to the foreground process."
    },
    {
        title: "Environment Variables",
        duration: "7 min",
        intro: "Environment variables are named settings that a process can read while it runs, such as a language choice or the folders to search for commands.",
        sections: [
            {
                heading: "Settings handed to a program",
                paragraphs: [
                    "Imagine starting a board game and telling the players, 'Use the blue rule sheet and play for 30 minutes.' Those settings help everyone know how to begin.",
                    "When a program starts, the operating system can give it environment variables: named pieces of text that tell the program about its surroundings or configuration."
                ],
                code: "LANG=en_US\nAPP_MODE=development",
                callout: {
                    title: "In everyday terms",
                    text: "An environment variable is a named setting made available to a running program."
                }
            },
            {
                heading: "A familiar example: PATH",
                paragraphs: [
                    "When you type a command into a terminal, the PATH variable lists folders where the system can look for that command. It is like a list of places to check before saying, 'I cannot find it.'",
                    "An application can also use its own settings, such as a development or production mode."
                ]
            },
            {
                heading: "Children often inherit settings",
                paragraphs: [
                    "If one process starts another, it can pass along its environment variables. The new process receives its own set of values; changing a value in the child does not automatically change the parent's copy.",
                    "Environment variables are convenient, but they are not a secure vault. Other users or diagnostic tools may be able to see them, so sensitive credentials need careful handling."
                ]
            }
        ],
        question: "A command-line tool checks PATH to find a program. What is PATH?",
        options: ["An environment variable listing folders to search", "A process state", "A CPU register", "A signal that closes the app"],
        answer: 0,
        explanation: "PATH is a named environment setting that commonly lists folders where commands can be found."
    },
    {
        title: "File Descriptors",
        duration: "8 min",
        intro: "A file descriptor is a small number a process uses as a handle for an open file or another input/output connection.",
        sections: [
            {
                heading: "A numbered coat-check ticket",
                paragraphs: [
                    "At a coat check, you get a small ticket instead of carrying the whole coat-check record around. The ticket number helps the attendant find your coat.",
                    "A file descriptor works like that ticket. When a process opens a file, the operating system gives it a number. The process uses that number to ask the operating system to read from or write to the open resource."
                ],
                diagram: ["Process uses number", "Operating system looks it up", "Open file or connection"]
            },
            {
                heading: "They are not only for disk files",
                paragraphs: [
                    "Despite the name, a descriptor can refer to more than a regular file. It can also refer to a pipe, a network connection, or a device such as a terminal.",
                    "The number is meaningful to that process. Another process can use the same number for a different resource."
                ],
                callout: {
                    title: "Common starting numbers",
                    text: "On Unix-like systems, 0 is usually standard input, 1 is standard output, and 2 is standard error."
                },
                table: {
                    headers: ["Number", "Common name", "Used for"],
                    rows: [
                        ["0", "stdin", "Input coming into the program"],
                        ["1", "stdout", "Normal output from the program"],
                        ["2", "stderr", "Error messages and diagnostics"]
                    ]
                }
            }
        ],
        question: "A process opens a file and receives the number 4. What is that number used for?",
        options: ["A handle the process can use to refer to the open file", "The file's size in bytes", "The process's priority", "The number of CPU cores"],
        answer: 0,
        explanation: "The file descriptor is a handle the process passes to the operating system when working with that open resource."
    },
    {
        title: "Standard Input, Output, and Error",
        duration: "8 min",
        intro: "Command-line programs usually start with three familiar channels: one to receive input, one to show normal results, and one to show errors.",
        sections: [
            {
                heading: "Think of a program as a small service desk",
                paragraphs: [
                    "The program receives requests, does some work, and gives a response. Computers make these paths available as three standard streams.",
                    "Standard input (stdin) is where input comes from. Standard output (stdout) is where normal results go. Standard error (stderr) is where warnings and error messages go."
                ],
                table: {
                    headers: ["Stream", "Plain meaning", "Example"],
                    rows: [
                        ["stdin", "Information going into a program", "Text you type or data from another command"],
                        ["stdout", "The program's normal results", "A list of matching files"],
                        ["stderr", "Problems or diagnostic notes", "A message that a file was not found"]
                    ]
                }
            },
            {
                heading: "Why keep results and errors separate?",
                paragraphs: [
                    "Suppose a program prints a list that another program needs to use. If error messages are mixed into that list, the next program may treat the error text like real data.",
                    "Keeping stdout and stderr separate lets you save the useful result while still seeing problems."
                ],
                callout: {
                    title: "Everyday example",
                    text: "Think of stdout as the answer on a receipt and stderr as a note from the cashier saying an item could not be scanned."
                }
            },
            {
                heading: "Connecting programs",
                paragraphs: [
                    "A terminal can send one program's stdout into another program's stdin. This connection is called a pipe and is covered in the next lesson.",
                    "The streams are channels, not the content itself. A program decides what it writes or reads through them."
                ],
                diagram: ["Input enters", "Program", "Results leave"]
            }
        ],
        question: "A command prints a useful result and also needs to report an error. Which stream is intended for the error?",
        options: ["stderr", "stdin", "stdout only", "The process ID"],
        answer: 0,
        explanation: "stderr is the standard channel for error messages and diagnostics, separate from normal output."
    },
    {
        title: "Inter-Process Communication",
        duration: "9 min",
        intro: "Inter-process communication, or IPC, is how separate running programs send information to each other or coordinate what they are doing.",
        sections: [
            {
                heading: "Why do programs need to communicate?",
                paragraphs: [
                    "Imagine a food-delivery app. One part handles your screen, another checks restaurant menus, and another tracks the delivery. These parts need to exchange information to work together.",
                    "When those parts run as separate processes, they cannot normally just read each other's private memory. They need an agreed way to communicate. That is IPC."
                ],
                diagram: ["Process A has information", "IPC carries it", "Process B receives information"]
            },
            {
                heading: "Common ways to communicate",
                bullets: [
                    "A pipe sends a stream of data from one process to another.",
                    "Shared memory lets processes use a jointly accessible area of memory.",
                    "A message queue stores messages for another process to receive.",
                    "A socket can connect processes on the same computer or across a network.",
                    "A signal can notify a process that something happened."
                ]
            },
            {
                heading: "Which method should be used?",
                paragraphs: [
                    "There is no single best method for every situation. A pipe is handy for a simple one-way flow. Shared memory can move large amounts of data quickly, but the processes must carefully take turns. Messages are easier to keep separate, but sending and receiving them takes work.",
                    "The choice depends on what the programs need to share and how they need to coordinate."
                ],
                callout: {
                    title: "Remember",
                    text: "IPC is the general name for communication between processes. Pipes, shared memory, and messages are different IPC methods."
                }
            }
        ],
        question: "Two isolated processes need to exchange information. What is the general name for the ways they communicate?",
        options: ["Inter-process communication (IPC)", "Context switching", "An exit status", "A process state"],
        answer: 0,
        explanation: "IPC is the general term for methods processes use to exchange data or coordinate."
    },
    {
        title: "Pipes",
        duration: "8 min",
        intro: "A pipe is a channel that carries data from one process to another, usually in one direction.",
        sections: [
            {
                heading: "A pipe is like a tube between programs",
                paragraphs: [
                    "Imagine one person putting notes into a tube and another person taking them out at the other end. A computer pipe carries data in a similar one-way flow.",
                    "A common use is connecting one program's output to another program's input. The first program produces data; the second reads it."
                ],
                diagram: ["First program's output", "Pipe carries data", "Second program's input"]
            },
            {
                heading: "A shell pipeline example",
                paragraphs: [
                    "In a command such as `cat notes.txt | sort`, the first command reads the file and sends its output through the pipe. The second command receives that output and sorts it.",
                    "The vertical bar `|` tells many command-line shells to connect the first program's standard output to the second program's standard input."
                ],
                code: "cat notes.txt | sort",
                callout: {
                    title: "Read it aloud",
                    text: "Run cat on notes.txt, then send its output into sort."
                }
            },
            {
                heading: "What if one side is slower?",
                paragraphs: [
                    "A pipe has a limited amount of temporary space. If the sender fills it faster than the receiver reads, the sender may have to wait. If the receiver asks for data before any arrives, it may also wait.",
                    "A pipe carries a flow of bytes. If the programs need to agree where one complete message ends and the next begins, they must follow a format."
                ]
            }
        ],
        question: "In `first | second`, where does the first program's output go?",
        options: ["Into the second program's input", "Into the CPU's cache", "Into the first program's process ID", "Directly into the keyboard"],
        answer: 0,
        explanation: "The pipe connects the first command's output to the second command's input."
    },
    {
        title: "Shared Memory",
        duration: "9 min",
        intro: "Shared memory is an area of computer memory that two or more processes are allowed to access.",
        sections: [
            {
                heading: "A shared whiteboard",
                paragraphs: [
                    "Imagine two people in separate rooms who are allowed to write on the same whiteboard. One person writes a number; the other can read it without someone carrying a copy back and forth.",
                    "Shared memory works similarly: the operating system sets up a memory area that multiple processes can use to exchange data."
                ],
                diagram: ["Process A can access", "Shared memory area", "Process B can access"]
            },
            {
                heading: "Why use it?",
                paragraphs: [
                    "If processes need to exchange a large amount of data, shared memory can be faster than repeatedly sending copies through other communication methods.",
                    "The trade-off is that both processes must agree how and when to use the shared area."
                ],
                callout: {
                    title: "The main danger: changing it at the same time",
                    text: "If both processes change the same shared data at once, one change can overwrite or conflict with the other."
                }
            },
            {
                heading: "Taking turns with shared data",
                paragraphs: [
                    "A lock is like a sign saying 'one person at a time.' A process locks the shared area before changing it, then unlocks it so another process can take a turn.",
                    "Without an agreed rule like this, the processes can see confusing or incomplete results. Coordinating access is called synchronization."
                ],
                callout: {
                    title: "Remember",
                    text: "Shared memory gives processes a common place to exchange data. Synchronization is how they avoid interfering with each other while using it."
                }
            }
        ],
        question: "Two processes use shared memory to update the same number. Why might they need a lock?",
        options: ["To take turns and avoid conflicting updates", "To create a new process", "To increase the disk size", "To send a signal to the keyboard"],
        answer: 0,
        explanation: "A lock helps coordinate access so simultaneous updates do not overwrite or corrupt each other."
    },
    {
        title: "Message Passing",
        duration: "8 min",
        intro: "Message passing lets processes communicate by sending and receiving separate pieces of information called messages.",
        sections: [
            {
                heading: "Leave a note instead of sharing a desk",
                paragraphs: [
                    "Imagine two people working in separate rooms. Instead of sharing the same desk, one person leaves a note in a mailbox and the other picks it up.",
                    "With message passing, one process sends a message and another process receives it. A queue or mailbox can hold the message until the receiver is ready."
                ],
                diagram: ["Sender writes message", "Message waits in mailbox", "Receiver reads message"]
            },
            {
                heading: "What can a message say?",
                paragraphs: [
                    "A message might say 'the order is ready,' contain a user's name, or ask another process to perform a task. The programs need to agree on the message's format so the receiver can understand it.",
                    "Unlike shared memory, the sender and receiver do not both directly change the same memory area. They exchange messages through a communication system."
                ],
                callout: {
                    title: "Why people use it",
                    text: "Messages keep the exchange explicit: one process sends a request or result, and another process receives it."
                }
            },
            {
                heading: "Questions a real system must answer",
                table: {
                    headers: ["Question", "Why it matters"],
                    rows: [
                        ["What if the receiver is busy?", "The message may need to wait in a queue"],
                        ["What if sending fails?", "The sender may need an error or retry"],
                        ["What if a message arrives twice?", "The receiver may need to avoid repeating work"],
                        ["Does order matter?", "Some tasks must handle messages in the order sent"]
                    ]
                },
                paragraphs: [
                    "These details become especially important when processes communicate over a network, because computers or connections can fail."
                ]
            }
        ],
        question: "In message passing, how does one process usually give information to another?",
        options: ["It sends a message that the other process receives", "It directly changes every variable in the other process", "It becomes the other process", "It gives the other process its CPU"],
        answer: 0,
        explanation: "Message passing communicates by sending and receiving messages, often through a queue or endpoint."
    }
];
