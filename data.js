// Complete dataset of 100 programming languages and language-related technologies
// Organized into the 9 specified categories

const CATEGORIES = [
  { id: 1, name: "General-purpose & popular", fullName: "General-purpose & popular languages", color: "#3b82f6", count: 20 },
  { id: 2, name: "Web development", fullName: "Web development languages", color: "#06b6d4", count: 10 },
  { id: 3, name: "System & low-level", fullName: "System & low-level programming languages", color: "#f97316", count: 10 },
  { id: 4, name: "Functional", fullName: "Functional programming languages", color: "#a855f7", count: 10 },
  { id: 5, name: "Database & data science", fullName: "Database & data science languages", color: "#10b981", count: 10 },
  { id: 6, name: "Scripting & automation", fullName: "Scripting & automation languages", color: "#eab308", count: 10 },
  { id: 7, name: "Other languages", fullName: "Other programming languages", color: "#f43f5e", count: 10 },
  { id: 8, name: "Scientific & hardware", fullName: "Scientific, hardware & specialized languages", color: "#6366f1", count: 10 },
  { id: 9, name: "Historical & additional", fullName: "Historical & additional languages", color: "#14b8a6", count: 10 }
];

const LANGUAGES = [
  // 1. General-purpose & popular languages (1-20)
  {
    id: 1, name: "Python", categoryId: 1, year: 1991, creator: "Guido van Rossum", type: "Language",
    paradigms: ["Multi-paradigm", "OOP", "Scripting"],
    summary: "Readable, high-level language dominating AI, data science, automation, and backend web development.",
    uses: ["AI / ML", "Web Backends", "Data Science", "Automation"],
    snippet: `# Hello World in Python\ndef greet(name):\n    return f"Hello, {name}!"\n\nprint(greet("World"))`
  },
  {
    id: 2, name: "C", categoryId: 1, year: 1972, creator: "Dennis Ritchie", type: "Language",
    paradigms: ["Procedural", "Structured"],
    summary: "Foundational systems language powering operating systems, embedded firmware, and modern compilers.",
    uses: ["OS Kernels", "Embedded Systems", "Compilers", "Databases"],
    snippet: `#include <stdio.h>\n\nint main(void) {\n    printf("Hello, World!\\n");\n    return 0;\n}`
  },
  {
    id: 3, name: "C++", categoryId: 1, year: 1985, creator: "Bjarne Stroustrup", type: "Language",
    paradigms: ["Multi-paradigm", "OOP", "Generic"],
    summary: "High-performance extension of C widely used in game engines, graphics, trading systems, and browsers.",
    uses: ["Game Engines", "Browsers", "HFT", "Robotics"],
    snippet: `#include <iostream>\n\nint main() {\n    std::cout << "Hello, World!\\n";\n    return 0;\n}`
  },
  {
    id: 4, name: "Java", categoryId: 1, year: 1995, creator: "James Gosling", type: "Language",
    paradigms: ["OOP", "Concurrent"],
    summary: "Platform-independent JVM language powering enterprise backends, banking systems, and Android apps.",
    uses: ["Enterprise", "Android", "Cloud Services", "Big Data"],
    snippet: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}`
  },
  {
    id: 5, name: "JavaScript", categoryId: 1, year: 1995, creator: "Brendan Eich", type: "Language",
    paradigms: ["Multi-paradigm", "Event-driven", "Functional"],
    summary: "The core scripting language of the web, running in every browser and on servers via Node.js.",
    uses: ["Web Frontend", "Node.js APIs", "Desktop Apps", "Mobile"],
    snippet: `const greet = (name) => \`Hello, \${name}!\`;\n\nconsole.log(greet("World"));`
  },
  {
    id: 6, name: "TypeScript", categoryId: 1, year: 2012, creator: "Anders Hejlsberg (Microsoft)", type: "Language",
    paradigms: ["Multi-paradigm", "Typed Superset"],
    summary: "Statically typed superset of JavaScript that compiles to JS for scalable, maintainable web apps.",
    uses: ["Large Web Apps", "Full-stack", "SDKs", "Tooling"],
    snippet: `function greet(name: string): string {\n  return \`Hello, \${name}!\`;\n}\n\nconsole.log(greet("World"));`
  },
  {
    id: 7, name: "C#", categoryId: 1, year: 2000, creator: "Anders Hejlsberg (Microsoft)", type: "Language",
    paradigms: ["OOP", "Functional", "Structured"],
    summary: "Modern .NET language used for enterprise apps, Unity game development, desktop tools, and web APIs.",
    uses: ["Unity Games", ".NET APIs", "Desktop Apps", "Cloud"],
    snippet: `using System;\n\nConsole.WriteLine("Hello, World!");`
  },
  {
    id: 8, name: "PHP", categoryId: 1, year: 1995, creator: "Rasmus Lerdorf", type: "Language",
    paradigms: ["Multi-paradigm", "Imperative", "OOP"],
    summary: "Server-side web scripting language powering WordPress, Laravel, and a huge share of the web.",
    uses: ["WordPress", "Laravel", "CMS", "Web Backends"],
    snippet: `<?php\n$name = "World";\necho "Hello, $name!\\n";`
  },
  {
    id: 9, name: "Ruby", categoryId: 1, year: 1995, creator: "Yukihiro Matsumoto", type: "Language",
    paradigms: ["OOP", "Dynamic", "Functional"],
    summary: "Developer-friendly, expressive language famed for Ruby on Rails rapid web application development.",
    uses: ["Web Apps (Rails)", "Scripting", "DevOps", "Prototyping"],
    snippet: `def greet(name)\n  "Hello, #{name}!"\nend\n\nputs greet("World")`
  },
  {
    id: 10, name: "Go", categoryId: 1, year: 2009, creator: "Google (Griesemer, Pike, Thompson)", type: "Language",
    paradigms: ["Concurrent", "Imperative", "Compiled"],
    summary: "Simple, fast compiled language built for cloud infrastructure, microservices, and lightweight concurrency.",
    uses: ["Cloud Native", "Docker / K8s", "Microservices", "CLI Tools"],
    snippet: `package main\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, World!")\n}`
  },
  {
    id: 11, name: "Rust", categoryId: 1, year: 2010, creator: "Graydon Hoare (Mozilla)", type: "Language",
    paradigms: ["Multi-paradigm", "Systems", "Safe"],
    summary: "Memory-safe systems language achieving C++-level speed without a garbage collector via ownership rules.",
    uses: ["Systems", "WebAssembly", "CLI Tools", "Blockchain"],
    snippet: `fn main() {\n    println!("Hello, World!");\n}`
  },
  {
    id: 12, name: "Swift", categoryId: 1, year: 2014, creator: "Chris Lattner (Apple)", type: "Language",
    paradigms: ["Multi-paradigm", "Protocol-oriented"],
    summary: "Fast, safe, expressive language designed by Apple for iOS, macOS, watchOS, and visionOS apps.",
    uses: ["iOS Apps", "macOS", "visionOS", "Server-side"],
    snippet: `let greeting = "Hello, World!"\nprint(greeting)`
  },
  {
    id: 13, name: "Kotlin", categoryId: 1, year: 2011, creator: "JetBrains", type: "Language",
    paradigms: ["OOP", "Functional", "Multiplatform"],
    summary: "Concise, null-safe JVM language endorsed by Google as the preferred language for Android development.",
    uses: ["Android", "JVM Backends", "Multiplatform", "Gradle"],
    snippet: `fun main() {\n    println("Hello, World!")\n}`
  },
  {
    id: 14, name: "Dart", categoryId: 1, year: 2011, creator: "Google", type: "Language",
    paradigms: ["OOP", "Async", "Typed"],
    summary: "Client-optimized language powering Flutter for cross-platform mobile, web, and desktop interfaces.",
    uses: ["Flutter Mobile", "Web UI", "Desktop UI", "CLI"],
    snippet: `void main() {\n  print('Hello, World!');\n}`
  },
  {
    id: 15, name: "Objective-C", categoryId: 1, year: 1984, creator: "Brad Cox & Tom Love", type: "Language",
    paradigms: ["OOP", "Reflective", "Message-passing"],
    summary: "Superset of C with Smalltalk-style messaging that powered NeXTSTEP and decades of Apple software.",
    uses: ["Legacy iOS", "macOS", "Cocoa APIs", "Frameworks"],
    snippet: `#import <Foundation/Foundation.h>\n\nint main() {\n    @autoreleasepool {\n        NSLog(@"Hello, World!");\n    }\n    return 0;\n}`
  },
  {
    id: 16, name: "Scala", categoryId: 1, year: 2004, creator: "Martin Odersky", type: "Language",
    paradigms: ["OOP", "Functional"],
    summary: "JVM language blending object-oriented and functional programming, widely used in Apache Spark.",
    uses: ["Apache Spark", "Data Pipelines", "Distributed Systems"],
    snippet: `@main def hello(): Unit =\n  println("Hello, World!")`
  },
  {
    id: 17, name: "Perl", categoryId: 1, year: 1987, creator: "Larry Wall", type: "Language",
    paradigms: ["Multi-paradigm", "Scripting"],
    summary: "Expressive scripting language legendary for text processing, regular expressions, and early CGI web scripts.",
    uses: ["Text Processing", "SysAdmin", "Bioinformatics", "Legacy CGI"],
    snippet: `use strict;\nuse warnings;\n\nprint "Hello, World!\\n";`
  },
  {
    id: 18, name: "Lua", categoryId: 1, year: 1993, creator: "PUC-Rio (Ierusalimschy et al.)", type: "Language",
    paradigms: ["Scripting", "Embeddable", "Prototype"],
    summary: "Tiny, blazing-fast embeddable scripting language loved in game engines (Roblox, Neovim, Redis).",
    uses: ["Game Scripting", "Roblox", "Neovim", "Embedded"],
    snippet: `local function greet(name)\n  return "Hello, " .. name .. "!"\nend\n\nprint(greet("World"))`
  },
  {
    id: 19, name: "Julia", categoryId: 1, year: 2012, creator: "Jeff Bezanson et al.", type: "Language",
    paradigms: ["Multiple Dispatch", "Scientific"],
    summary: "High-level dynamic language designed for numerical computing with performance approaching C.",
    uses: ["Scientific Computing", "ML", "Simulations", "Physics"],
    snippet: `function greet(name)\n    println("Hello, $name!")\nend\n\ngreet("World")`
  },
  {
    id: 20, name: "MATLAB", categoryId: 1, year: 1984, creator: "Cleve Moler (MathWorks)", type: "Language",
    paradigms: ["Array", "Numerical", "Procedural"],
    summary: "Numeric computing language and environment built for matrix math, signal processing, and engineering.",
    uses: ["Signal Processing", "Control Systems", "Engineering", "Math"],
    snippet: `A = [1 2; 3 4];\ndisp("Hello, World!");\ndisp(det(A));`
  },

  // 2. Web development languages (21-30)
  {
    id: 21, name: "HTML", categoryId: 2, year: 1993, creator: "Tim Berners-Lee", type: "Markup",
    paradigms: ["Declarative", "Markup"],
    summary: "Standard markup language defining the structure and semantics of every web page.",
    uses: ["Web Structure", "Accessibility", "SEO", "Emails"],
    snippet: `<!DOCTYPE html>\n<html lang="en">\n  <body>\n    <h1>Hello, World!</h1>\n  </body>\n</html>`
  },
  {
    id: 22, name: "CSS", categoryId: 2, year: 1996, creator: "Håkon Wium Lie", type: "Stylesheet",
    paradigms: ["Declarative", "Rule-based"],
    summary: "Stylesheet language controlling layout, typography, animations, and responsive design on the web.",
    uses: ["Layouts", "Animations", "Theming", "Responsive UI"],
    snippet: `.hero {\n  display: grid;\n  place-items: center;\n  color: #38bdf8;\n}`
  },
  {
    id: 23, name: "SQL", categoryId: 2, year: 1974, creator: "Donald Chamberlin & Raymond Boyce", type: "Query Language",
    paradigms: ["Declarative", "Relational"],
    summary: "Domain-specific language for querying, modeling, and managing relational databases worldwide.",
    uses: ["PostgreSQL / MySQL", "Analytics", "Backend Data", "Reporting"],
    snippet: `SELECT name, role\nFROM developers\nWHERE active = TRUE\nORDER BY name ASC;`
  },
  {
    id: 24, name: "PL/SQL", categoryId: 2, year: 1992, creator: "Oracle Corporation", type: "Procedural SQL",
    paradigms: ["Procedural", "Database"],
    summary: "Oracle's procedural extension to SQL for stored procedures, triggers, and complex database logic.",
    uses: ["Oracle DB", "Stored Procedures", "Triggers", "Batch Jobs"],
    snippet: `BEGIN\n  DBMS_OUTPUT.PUT_LINE('Hello, World!');\nEND;\n/`
  },
  {
    id: 25, name: "T-SQL", categoryId: 2, year: 1993, creator: "Microsoft / Sybase", type: "Procedural SQL",
    paradigms: ["Procedural", "Database"],
    summary: "Transact-SQL extends SQL with variables, error handling, and procedural flow for SQL Server.",
    uses: ["SQL Server", "Azure SQL", "ETL", "Reporting"],
    snippet: `DECLARE @msg NVARCHAR(50) = 'Hello, World!';\nPRINT @msg;`
  },
  {
    id: 26, name: "Elm", categoryId: 2, year: 2012, creator: "Evan Czaplicki", type: "Language",
    paradigms: ["Pure Functional", "Reactive"],
    summary: "Delightful functional language that compiles to JavaScript with zero runtime exceptions.",
    uses: ["Frontend SPAs", "Reliable UIs", "Charts", "Education"],
    snippet: `module Main exposing (main)\nimport Html exposing (text)\n\nmain =\n    text "Hello, World!"`
  },
  {
    id: 27, name: "CoffeeScript", categoryId: 2, year: 2009, creator: "Jeremy Ashkenas", type: "Language",
    paradigms: ["Transpiled", "Functional", "OOP"],
    summary: "Clean, indentation-based language compiling to JavaScript; inspired many modern ES6 features.",
    uses: ["Legacy Rails Apps", "Quick Scripts", "JS Inspiration"],
    snippet: `greet = (name) -> "Hello, #{name}!"\nconsole.log greet "World"`
  },
  {
    id: 28, name: "ActionScript", categoryId: 2, year: 1998, creator: "Macromedia / Adobe", type: "Language",
    paradigms: ["OOP", "Event-driven"],
    summary: "ECMAScript-based language that powered interactive Adobe Flash web games, apps, and animations.",
    uses: ["Flash Games", "Legacy RIAs", "Adobe AIR", "Animation"],
    snippet: `package {\n  import flash.display.Sprite;\n  public class Hello extends Sprite {\n    public function Hello() {\n      trace("Hello, World!");\n    }\n  }\n}`
  },
  {
    id: 29, name: "ASP.NET", categoryId: 2, year: 2002, creator: "Microsoft", type: "Framework",
    note: "Technology/framework (not a language)",
    paradigms: ["Web Framework", "MVC", "Server-side"],
    summary: "Microsoft's cross-platform web framework for building modern APIs and apps using C# or F#.",
    uses: ["REST APIs", "Blazor Apps", "Enterprise Web", "Microservices"],
    snippet: `// ASP.NET Core Minimal API (C#)\nvar app = WebApplication.Create();\napp.MapGet("/", () => "Hello, World!");\napp.Run();`
  },
  {
    id: 30, name: "WebAssembly", categoryId: 2, year: 2017, creator: "W3C Community Group", type: "Binary Format",
    note: "Binary instruction format",
    paradigms: ["Stack Machine", "Portable Binary"],
    summary: "Low-level binary instruction format enabling C, C++, and Rust code to run at near-native speed in browsers.",
    uses: ["Browser Apps", "Figma / Games", "Edge Compute", "Plugins"],
    snippet: `(module\n  (func (export "add") (param i32 i32) (result i32)\n    local.get 0\n    local.get 1\n    i32.add))`
  },

  // 3. System & low-level programming languages (31-40)
  {
    id: 31, name: "Assembly", categoryId: 3, year: 1949, creator: "Kathleen Booth et al.", type: "Low-level",
    paradigms: ["Imperative", "Hardware-direct"],
    summary: "Symbolic representation of CPU machine instructions giving total control over registers and memory.",
    uses: ["Bootloaders", "Drivers", "Reverse Engineering", "Embedded"],
    snippet: `section .data\n    msg db "Hello, World!", 10\nsection .text\n    global _start\n_start:\n    mov eax, 4\n    mov ebx, 1\n    mov ecx, msg`
  },
  {
    id: 32, name: "Fortran", categoryId: 3, year: 1957, creator: "John Backus (IBM)", type: "Language",
    paradigms: ["Imperative", "Array", "Scientific"],
    summary: "The first widely used high-level language; still unmatched for weather modeling and HPC simulations.",
    uses: ["Climate Modeling", "Supercomputing", "Physics", "CFD"],
    snippet: `program hello\n    print *, "Hello, World!"\nend program hello`
  },
  {
    id: 33, name: "COBOL", categoryId: 3, year: 1959, creator: "Grace Hopper & CODASYL", type: "Language",
    paradigms: ["Imperative", "Business"],
    summary: "English-like business language that still processes trillions in banking, insurance, and government transactions.",
    uses: ["Core Banking", "Mainframes", "Insurance", "Payroll"],
    snippet: `IDENTIFICATION DIVISION.\nPROGRAM-ID. HELLO.\nPROCEDURE DIVISION.\n    DISPLAY "HELLO, WORLD!".\n    STOP RUN.`
  },
  {
    id: 34, name: "Pascal", categoryId: 3, year: 1970, creator: "Niklaus Wirth", type: "Language",
    paradigms: ["Procedural", "Structured"],
    summary: "Clean, strongly typed teaching language that shaped structured programming and early personal computing.",
    uses: ["CS Education", "Legacy Apps", "Algorithms", "Compilers"],
    snippet: `program Hello;\nbegin\n  writeln('Hello, World!');\nend.`
  },
  {
    id: 35, name: "Delphi", categoryId: 3, year: 1995, creator: "Anders Hejlsberg (Borland)", type: "Language",
    paradigms: ["OOP", "RAD", "Event-driven"],
    summary: "Object Pascal dialect and rapid GUI IDE beloved for building fast native Windows and cross-platform apps.",
    uses: ["Desktop GUI", "POS Systems", "Industrial Apps", "Legacy Win32"],
    snippet: `program HelloDelphi;\nbegin\n  Writeln('Hello, World!');\nend.`
  },
  {
    id: 36, name: "Ada", categoryId: 3, year: 1980, creator: "Jean Ichbiah", type: "Language",
    paradigms: ["Structured", "OOP", "Safety-critical"],
    summary: "Strictly typed, ultra-reliable language built for aviation, defense, spacecraft, and railway control systems.",
    uses: ["Avionics", "Aerospace", "Defense", "Rail Signaling"],
    snippet: `with Ada.Text_IO;\nprocedure Hello is\nbegin\n   Ada.Text_IO.Put_Line("Hello, World!");\nend Hello;`
  },
  {
    id: 37, name: "Zig", categoryId: 3, year: 2016, creator: "Andrew Kelley", type: "Language",
    paradigms: ["Systems", "Manual Memory", "Comptime"],
    summary: "Modern C replacement featuring no hidden control flow, compile-time execution, and seamless C interop.",
    uses: ["Systems", "Compilers", "Game Engines", "Cross-compiling"],
    snippet: `const std = @import("std");\n\npub fn main() void {\n    std.debug.print("Hello, World!\\n", .{});\n}`
  },
  {
    id: 38, name: "Nim", categoryId: 3, year: 2008, creator: "Andreas Rumpf", type: "Language",
    paradigms: ["Compiled", "Multi-paradigm", "Meta"],
    summary: "Python-like readable syntax compiled to efficient C/C++ or JavaScript with powerful macros.",
    uses: ["CLI Tools", "Web Backends", "Game Dev", "Embedded"],
    snippet: `proc greet(name: string): string =\n  "Hello, " & name & "!"\n\necho greet("World")`
  },
  {
    id: 39, name: "D", categoryId: 3, year: 2001, creator: "Walter Bright", type: "Language",
    paradigms: ["Multi-paradigm", "Systems", "OOP"],
    summary: "Systems language blending C++ power and native compilation with cleaner syntax and built-in unit testing.",
    uses: ["Systems", "Game Dev", "CLI", "Data Processing"],
    snippet: `import std.stdio;\n\nvoid main() {\n    writeln("Hello, World!");\n}`
  },
  {
    id: 40, name: "Objective-C++", categoryId: 3, year: 1995, creator: "Apple / NeXT", type: "Language",
    paradigms: ["Hybrid", "OOP", "Systems"],
    summary: "Hybrid language allowing seamless mixing of Objective-C and C++ code inside Apple platform projects.",
    uses: ["iOS/macOS C++ Libs", "Game Engines", "Audio DSP", "Browsers"],
    snippet: `#import <Foundation/Foundation.h>\n#include <string>\n\nvoid logHello(const std::string& s) {\n    NSLog(@"Hello, %s!", s.c_str());\n}`
  },

  // 4. Functional programming languages (41-50)
  {
    id: 41, name: "Haskell", categoryId: 4, year: 1990, creator: "Haskell Committee", type: "Language",
    paradigms: ["Pure Functional", "Lazy", "Typed"],
    summary: "Statically typed, purely functional language with lazy evaluation, monads, and strong type inference.",
    uses: ["Compilers", "Fintech", "Formal Verification", "Research"],
    snippet: `main :: IO ()\nmain = putStrLn "Hello, World!"`
  },
  {
    id: 42, name: "Lisp", categoryId: 4, year: 1958, creator: "John McCarthy", type: "Language",
    paradigms: ["Functional", "Homoiconic", "Symbolic"],
    summary: "One of the oldest programming languages, famous for S-expressions, macros, and early AI research.",
    uses: ["AI History", "Emacs", "CAD Scripting", "Compilers"],
    snippet: `(defun greet (name)\n  (format t "Hello, ~a!~%" name))\n\n(greet "World")`
  },
  {
    id: 43, name: "Scheme", categoryId: 4, year: 1975, creator: "Gerald Sussman & Guy Steele", type: "Language",
    paradigms: ["Functional", "Minimalist Lisp"],
    summary: "Elegant, minimalist Lisp dialect famous from SICP, emphasizing lexical scoping and tail recursion.",
    uses: ["CS Education", "Scripting", "Language Design"],
    snippet: `(define (greet name)\n  (display (string-append "Hello, " name "!\\n")))\n\n(greet "World")`
  },
  {
    id: 44, name: "Clojure", categoryId: 4, year: 2007, creator: "Rich Hickey", type: "Language",
    paradigms: ["Functional", "Dynamic", "Lisp"],
    summary: "Modern Lisp running on the JVM with immutable persistent data structures and strong concurrency.",
    uses: ["Backend APIs", "Data Pipelines", "ClojureScript UI"],
    snippet: `(defn greet [name]\n  (str "Hello, " name "!"))\n\n(println (greet "World"))`
  },
  {
    id: 45, name: "Erlang", categoryId: 4, year: 1986, creator: "Joe Armstrong et al. (Ericsson)", type: "Language",
    paradigms: ["Functional", "Concurrent", "Actor"],
    summary: "Fault-tolerant language designed for telecom switches and ultra-reliable distributed systems.",
    uses: ["WhatsApp", "RabbitMQ", "Telecom", "Distributed Systems"],
    snippet: `-module(hello).\n-export([start/0]).\n\nstart() ->\n    io:format("Hello, World!~n").`
  },
  {
    id: 46, name: "Elixir", categoryId: 4, year: 2011, creator: "José Valim", type: "Language",
    paradigms: ["Functional", "Concurrent", "BEAM"],
    summary: "Ruby-inspired syntax running on Erlang's BEAM VM, powering real-time apps with Phoenix LiveView.",
    uses: ["Real-time Web", "Chat Systems", "IoT", "Fault-tolerant APIs"],
    snippet: `defmodule Greeter do\n  def hello(name), do: "Hello, #{name}!"\nend\n\nIO.puts Greeter.hello("World")`
  },
  {
    id: 47, name: "F#", categoryId: 4, year: 2005, creator: "Don Syme (Microsoft)", type: "Language",
    paradigms: ["Functional-first", "Typed", ".NET"],
    summary: "Concise, functional-first language on .NET great for domain modeling, finance, and data processing.",
    uses: ["Fintech", "Data Pipelines", ".NET APIs", "Modeling"],
    snippet: `let greet name = sprintf "Hello, %s!" name\nprintfn "%s" (greet "World")`
  },
  {
    id: 48, name: "OCaml", categoryId: 4, year: 1996, creator: "Xavier Leroy et al. (INRIA)", type: "Language",
    paradigms: ["Functional", "OOP", "Typed"],
    summary: "Fast, expressive ML-family language used in compilers, Jane Street trading, and static analyzers.",
    uses: ["Compilers", "Trading", "Formal Tools", "Rust Bootstrapping"],
    snippet: `let () =\n  print_endline "Hello, World!"`
  },
  {
    id: 49, name: "Standard ML", categoryId: 4, year: 1983, creator: "Robin Milner et al.", type: "Language",
    paradigms: ["Functional", "Strongly Typed"],
    summary: "Formally specified functional language that pioneered Hindley-Milner type inference and module systems.",
    uses: ["PL Research", "Theorem Provers", "Education", "Compilers"],
    snippet: `fun greet name = "Hello, " ^ name ^ "!\\n";\nprint (greet "World");`
  },
  {
    id: 50, name: "Racket", categoryId: 4, year: 1995, creator: "Matthias Felleisen & PLT", type: "Language",
    paradigms: ["Multi-paradigm", "Lisp", "Language-oriented"],
    summary: "Programmable Lisp platform designed for creating new domain-specific languages and teaching CS.",
    uses: ["DSLs", "CS Education", "Scripting", "Language Labs"],
    snippet: `#lang racket\n(displayln "Hello, World!")`
  },

  // 5. Database & data science languages (51-60)
  {
    id: 51, name: "R", categoryId: 5, year: 1993, creator: "Ross Ihaka & Robert Gentleman", type: "Language",
    paradigms: ["Statistical", "Functional", "Array"],
    summary: "Premier language for statistical computing, bioinformatics, academic research, and ggplot2 visualization.",
    uses: ["Statistics", "Bioinformatics", "Data Viz", "Academia"],
    snippet: `nums <- c(10, 20, 30, 40)\ncat("Hello, World! Mean:", mean(nums), "\\n")`
  },
  {
    id: 52, name: "SAS", categoryId: 5, year: 1976, creator: "Anthony Barr & James Goodnight", type: "Statistical",
    paradigms: ["Procedural", "Analytics"],
    summary: "Enterprise statistical analytics language widely trusted in pharmaceuticals, clinical trials, and banking.",
    uses: ["Clinical Trials", "Risk Analytics", "Biostatistics", "Banking"],
    snippet: `data _null_;\n  put "Hello, World!";\nrun;`
  },
  {
    id: 53, name: "SPSS", categoryId: 5, year: 1968, creator: "Norman Nie et al.", type: "Statistical Syntax",
    paradigms: ["Declarative", "Statistical"],
    summary: "Command syntax language powering IBM SPSS for survey analysis, psychology, and social sciences.",
    uses: ["Surveys", "Social Science", "Healthcare", "Market Research"],
    snippet: `DESCRIPTIVES VARIABLES=score age\n  /STATISTICS=MEAN STDDEV MIN MAX.`
  },
  {
    id: 54, name: "Wolfram Language", categoryId: 5, year: 1988, creator: "Stephen Wolfram", type: "Language",
    paradigms: ["Symbolic", "Functional", "Rule-based"],
    summary: "Knowledge-based symbolic language behind Mathematica and Wolfram|Alpha with vast built-in math data.",
    uses: ["Symbolic Math", "Physics", "Data Viz", "AI Knowledge"],
    snippet: `Print["Hello, World!"];\nIntegrate[x^2 * Sin[x], x]`
  },
  {
    id: 55, name: "GraphQL", categoryId: 5, year: 2015, creator: "Facebook (Meta)", type: "Query Language",
    paradigms: ["Declarative", "Schema-driven"],
    summary: "API query language allowing clients to request the exact shape of data they need in a single call.",
    uses: ["Modern APIs", "BFF Layer", "Mobile Apps", "Data Federation"],
    snippet: `query {\n  language(id: 55) {\n    name\n    year\n    paradigms\n  }\n}`
  },
  {
    id: 56, name: "HiveQL", categoryId: 5, year: 2010, creator: "Facebook / Apache Hive", type: "Query Language",
    paradigms: ["Declarative", "Batch SQL"],
    summary: "SQL-like query language for analyzing petabyte-scale datasets stored in Apache Hadoop data lakes.",
    uses: ["Big Data ETL", "Hadoop", "Log Analytics", "Data Warehousing"],
    snippet: `SELECT category, COUNT(*) AS total\nFROM languages_table\nGROUP BY category;`
  },
  {
    id: 57, name: "Pig Latin", categoryId: 5, year: 2008, creator: "Yahoo! / Apache Pig", type: "Dataflow",
    paradigms: ["Dataflow", "Procedural"],
    summary: "High-level dataflow scripting language that compiles step-by-step pipelines into MapReduce jobs.",
    uses: ["Hadoop Pipelines", "ETL", "Log Transformation"],
    snippet: `data = LOAD 'langs.csv' USING PigStorage(',');\nfiltered = FILTER data BY $1 > 2000;\nDUMP filtered;`
  },
  {
    id: 58, name: "Cypher", categoryId: 5, year: 2011, creator: "Neo4j", type: "Graph Query",
    paradigms: ["Declarative", "Pattern-matching"],
    summary: "ASCII-art graph query language for finding paths, relationships, and communities in Neo4j.",
    uses: ["Knowledge Graphs", "Fraud Detection", "Recommendations"],
    snippet: `MATCH (l:Language)-[:INFLUENCED]->(m:Language)\nWHERE l.name = 'C'\nRETURN m.name;`
  },
  {
    id: 59, name: "Gremlin", categoryId: 5, year: 2009, creator: "Marko Rodriguez (Apache TinkerPop)", type: "Graph Traversal",
    paradigms: ["Functional", "Traversal"],
    summary: "Graph traversal language supported across Amazon Neptune, JanusGraph, and Azure Cosmos DB.",
    uses: ["Graph Traversal", "Network Analysis", "Neptune DB"],
    snippet: `g.V().has('language', 'name', 'Lisp')\n .out('influenced')\n .values('name')`
  },
  {
    id: 60, name: "XQuery", categoryId: 5, year: 2007, creator: "W3C", type: "Query Language",
    paradigms: ["Functional", "Declarative"],
    summary: "W3C functional query language designed to extract, transform, and construct structured XML data.",
    uses: ["XML Databases", "Publishing", "Document Search", "Feeds"],
    snippet: `for $l in doc("langs.xml")//language\nwhere $l/year >= 2010\nreturn $l/name`
  },

  // 6. Scripting & automation languages (61-70)
  {
    id: 61, name: "Bash", categoryId: 6, year: 1989, creator: "Brian Fox (GNU)", type: "Shell Scripting",
    paradigms: ["Shell", "Imperative", "Pipeline"],
    summary: "Default Unix/Linux shell scripting language automating builds, deployments, and server operations.",
    uses: ["Linux Admin", "CI/CD Pipelines", "DevOps", "Automation"],
    snippet: `#!/usr/bin/env bash\nname="World"\necho "Hello, $name!"`
  },
  {
    id: 62, name: "PowerShell", categoryId: 6, year: 2006, creator: "Jeffrey Snover (Microsoft)", type: "Shell Scripting",
    paradigms: ["Object Pipeline", "Scripting"],
    summary: "Cross-platform shell and automation framework that passes rich .NET objects between commands.",
    uses: ["Windows Admin", "Azure Cloud", "DevOps", "Automation"],
    snippet: `$name = "World"\nWrite-Output "Hello, $name!"`
  },
  {
    id: 63, name: "Zsh", categoryId: 6, year: 1990, creator: "Paul Falstad", type: "Shell Scripting",
    paradigms: ["Shell", "Interactive"],
    summary: "Feature-rich Unix shell (default on macOS) with advanced completion, globbing, and Oh My Zsh plugins.",
    uses: ["macOS Shell", "Developer CLI", "Prompt Themes", "Scripting"],
    snippet: `#!/usr/bin/env zsh\nlangs=(Python Rust Go)\nprint "Hello from $langs[1]!"`
  },
  {
    id: 64, name: "Tcl", categoryId: 6, year: 1988, creator: "John Ousterhout", type: "Scripting",
    paradigms: ["Command-oriented", "Embeddable"],
    summary: "Simple embeddable scripting language widely used with Tk GUIs, EDA chip design, and network testing.",
    uses: ["EDA / Chip Design", "Tk GUIs", "Network Gear", "Testing"],
    snippet: `set name "World"\nputs "Hello, $name!"`
  },
  {
    id: 65, name: "AWK", categoryId: 6, year: 1977, creator: "Aho, Weinberger & Kernighan", type: "Text Processing",
    paradigms: ["Pattern-action", "Data-driven"],
    summary: "Compact Unix powerhouse for scanning, filtering, and summarizing structured text logs and CSV files.",
    uses: ["Log Parsing", "CSV Reports", "One-liners", "Unix Pipes"],
    snippet: `BEGIN { print "Hello, World!" }\n$1 == "Python" { print $0 }`
  },
  {
    id: 66, name: "Sed", categoryId: 6, year: 1974, creator: "Lee E. McMahon", type: "Stream Editor",
    paradigms: ["Stream", "Regex-driven"],
    summary: "Non-interactive stream editor executing rapid regex substitutions and transformations on text streams.",
    uses: ["Find & Replace", "Shell Pipelines", "Config Patching"],
    snippet: `# Replace foo with bar in a stream\necho "Hello, foo!" | sed 's/foo/World/g'`
  },
  {
    id: 67, name: "VBScript", categoryId: 6, year: 1996, creator: "Microsoft", type: "Scripting",
    paradigms: ["Imperative", "Event-driven"],
    summary: "Visual Basic scripting language historically used in Windows administration, WSH, and classic ASP.",
    uses: ["Legacy Windows", "Office Macros", "Classic ASP", "IT Scripts"],
    snippet: `Dim name\nname = "World"\nWScript.Echo "Hello, " & name & "!"`
  },
  {
    id: 68, name: "JScript", categoryId: 6, year: 1996, creator: "Microsoft", type: "Scripting",
    paradigms: ["Multi-paradigm", "Scripting"],
    summary: "Microsoft's dialect of ECMAScript for Internet Explorer and Windows Script Host automation.",
    uses: ["Windows Script Host", "Legacy IE", "Classic ASP"],
    snippet: `var msg = "Hello, World!";\nWScript.Echo(msg);`
  },
  {
    id: 69, name: "AutoHotkey", categoryId: 6, year: 2003, creator: "Chris Mallett", type: "Automation",
    paradigms: ["Event-driven", "Macro"],
    summary: "Windows automation scripting language for custom hotkeys, text expanders, and GUI macros.",
    uses: ["Keyboard Macros", "Window Management", "Productivity"],
    snippet: `; Press Ctrl+J to type greeting\n^j::\n{\n    SendText "Hello, World!"\n}`
  },
  {
    id: 70, name: "AppleScript", categoryId: 6, year: 1993, creator: "Apple Inc.", type: "Scripting",
    paradigms: ["Natural-language", "Automation"],
    summary: "English-like macOS scripting language for automating communication between desktop applications.",
    uses: ["macOS Automation", "Shortcuts", "Creative Workflows"],
    snippet: `display dialog "Hello, World!" buttons {"OK"} default button "OK"`
  },

  // 7. Other programming languages (71-80)
  {
    id: 71, name: "Prolog", categoryId: 7, year: 1972, creator: "Alain Colmerauer", type: "Language",
    paradigms: ["Logic", "Declarative"],
    summary: "Logic programming language based on facts, rules, and automated backtracking inference.",
    uses: ["Expert Systems", "NLP", "Constraint Solving", "AI"],
    snippet: `greeting('Hello, World!').\n\n?- greeting(Msg), write(Msg).`
  },
  {
    id: 72, name: "Smalltalk", categoryId: 7, year: 1972, creator: "Alan Kay et al. (Xerox PARC)", type: "Language",
    paradigms: ["Pure OOP", "Reflective", "Live"],
    summary: "Pure object-oriented pioneer where everything is an object; inspired Ruby, Objective-C, and modern IDEs.",
    uses: ["IDE Pioneers", "Live Coding", "Education", "Finance"],
    snippet: `Transcript show: 'Hello, World!'; cr.`
  },
  {
    id: 73, name: "Logo", categoryId: 7, year: 1967, creator: "Seymour Papert, Wally Feurzeig", type: "Educational",
    paradigms: ["Educational", "Functional", "Lisp-like"],
    summary: "Iconic educational language famous for turtle graphics, introducing generations of kids to coding.",
    uses: ["Turtle Graphics", "Kids Coding", "Geometry"],
    snippet: `REPEAT 4 [\n  FORWARD 100\n  RIGHT 90\n]`
  },
  {
    id: 74, name: "Scratch", categoryId: 7, year: 2007, creator: "MIT Media Lab", type: "Visual Block",
    paradigms: ["Visual", "Event-driven", "Block"],
    summary: "Drag-and-drop block programming language empowering millions of beginners to create games and stories.",
    uses: ["Beginners", "Schools", "Interactive Games", "Animations"],
    snippet: `when [green flag] clicked\nsay [Hello, World!] for (2) seconds`
  },
  {
    id: 75, name: "Blockly", categoryId: 7, year: 2012, creator: "Google", type: "Visual Block",
    paradigms: ["Visual", "Code-generating"],
    summary: "Google's web library for building custom drag-and-drop block editors that emit JS, Python, or Lua.",
    uses: ["EdTech Apps", "Robotics UI", "No-code Builders"],
    snippet: `// Blockly generates clean target code:\nwindow.alert('Hello, World!');`
  },
  {
    id: 76, name: "Processing", categoryId: 7, year: 2001, creator: "Ben Fry & Casey Reas", type: "Creative Coding",
    paradigms: ["Visual", "OOP", "Java-based"],
    summary: "Creative coding language and sketchbook turning code into generative art, visuals, and interactive installations.",
    uses: ["Generative Art", "Visualizations", "Design", "Prototyping"],
    snippet: `void setup() {\n  size(400, 200);\n}\nvoid draw() {\n  background(15);\n  text("Hello, World!", 150, 100);\n}`
  },
  {
    id: 77, name: "PureBasic", categoryId: 7, year: 2000, creator: "Frederic Laboureur", type: "Language",
    paradigms: ["Procedural", "Compiled"],
    summary: "Lightweight BASIC dialect compiling directly to tiny, dependency-free native executables.",
    uses: ["Indie Tools", "2D Games", "Tiny Utilities"],
    snippet: `MessageRequester("Greeting", "Hello, World!")`
  },
  {
    id: 78, name: "Crystal", categoryId: 7, year: 2014, creator: "Ary Borenszweig et al.", type: "Language",
    paradigms: ["OOP", "Compiled", "Statically Typed"],
    summary: "Compiled language combining Ruby's joyful syntax with C-like performance and static type checking.",
    uses: ["Fast Web APIs", "CLI Tools", "Microservices"],
    snippet: `def greet(name : String)\n  "Hello, #{name}!"\nend\n\nputs greet("World")`
  },
  {
    id: 79, name: "V", categoryId: 7, year: 2019, creator: "Alexander Medvednikov", type: "Language",
    paradigms: ["Compiled", "Simple", "Systems"],
    summary: "Fast, minimal systems language aiming for Go-like simplicity, instant compilation, and C interop.",
    uses: ["CLI Tools", "Web Apps", "Systems", "Graphics"],
    snippet: `fn main() {\n    println('Hello, World!')\n}`
  },
  {
    id: 80, name: "Forth", categoryId: 7, year: 1970, creator: "Charles H. Moore", type: "Language",
    paradigms: ["Stack-oriented", "Concatenative"],
    summary: "Compact stack-based language using Reverse Polish Notation, famed in astronomy and space probes.",
    uses: ["Embedded", "Bootloaders", "Space Probes", "Retro Computing"],
    snippet: `: GREET ( -- )\n  ." Hello, World!" CR ;\nGREET`
  },

  // 8. Scientific, hardware & specialized languages (81-90)
  {
    id: 81, name: "Verilog", categoryId: 8, year: 1984, creator: "Phil Moorby", type: "HDL",
    paradigms: ["Hardware Description", "Concurrent"],
    summary: "Hardware description language used to design, simulate, and synthesize digital chips and FPGAs.",
    uses: ["ASIC Design", "FPGAs", "CPUs", "Digital Logic"],
    snippet: `module hello;\n  initial begin\n    $display("Hello, World!");\n    $finish;\n  end\nendmodule`
  },
  {
    id: 82, name: "SystemVerilog", categoryId: 8, year: 2002, creator: "Accellera / IEEE", type: "HDL / HVL",
    paradigms: ["Hardware", "Verification", "OOP"],
    summary: "Unified extension of Verilog adding object-oriented verification and assertions for complex SoCs.",
    uses: ["Chip Verification", "SoC Design", "UVM", "FPGAs"],
    snippet: `module hello;\n  initial $display("Hello, SystemVerilog!");\nendmodule`
  },
  {
    id: 83, name: "VHDL", categoryId: 8, year: 1983, creator: "US DoD / IEEE", type: "HDL",
    paradigms: ["Hardware Description", "Strongly Typed"],
    summary: "Strongly typed Ada-inspired hardware description language widely used in aerospace and European chip design.",
    uses: ["FPGAs", "Aerospace", "Telecom Chips", "Digital Circuits"],
    snippet: `entity hello is end;\narchitecture sim of hello is\nbegin\n  process begin report "Hello, World!"; wait; end process;\nend;`
  },
  {
    id: 84, name: "OpenCL C", categoryId: 8, year: 2009, creator: "Apple / Khronos Group", type: "Compute Kernel",
    paradigms: ["Parallel", "Heterogeneous"],
    summary: "C-based kernel language for writing portable parallel compute code across GPUs, CPUs, and FPGAs.",
    uses: ["GPU Compute", "Image Processing", "Cross-vendor HPC"],
    snippet: `__kernel void add(__global const float* a,\n                  __global float* out) {\n  int i = get_global_id(0);\n  out[i] = a[i] + 1.0f;\n}`
  },
  {
    id: 85, name: "CUDA C++", categoryId: 8, year: 2006, creator: "NVIDIA", type: "GPU Compute",
    paradigms: ["SIMT", "Parallel", "Systems"],
    summary: "NVIDIA's parallel computing platform powering modern deep learning, LLM training, and GPU simulations.",
    uses: ["AI Training", "LLMs", "Scientific HPC", "Rendering"],
    snippet: `__global__ void helloKernel() {\n    printf("Hello from GPU thread %d!\\n", threadIdx.x);\n}`
  },
  {
    id: 86, name: "GLSL", categoryId: 8, year: 2004, creator: "Khronos Group", type: "Shader Language",
    paradigms: ["Data-parallel", "Graphics"],
    summary: "OpenGL Shading Language running vertex and fragment shaders directly on GPUs for 3D games and WebGL.",
    uses: ["WebGL", "OpenGL Games", "Visual Effects", "Shaders"],
    snippet: `#version 330 core\nout vec4 FragColor;\nvoid main() {\n    FragColor = vec4(0.2, 0.7, 1.0, 1.0);\n}`
  },
  {
    id: 87, name: "HLSL", categoryId: 8, year: 2002, creator: "Microsoft", type: "Shader Language",
    paradigms: ["Data-parallel", "Graphics"],
    summary: "High-Level Shader Language for DirectX pipelines, driving AAA PC and Xbox graphics rendering.",
    uses: ["DirectX 12", "Unreal / Unity", "AAA Games", "Raytracing"],
    snippet: `float4 PSMain() : SV_TARGET {\n    return float4(0.2, 0.8, 0.6, 1.0);\n}`
  },
  {
    id: 88, name: "GAMS", categoryId: 8, year: 1978, creator: "Alexander Meeraus & Anthony Brooke", type: "Optimization",
    paradigms: ["Declarative", "Mathematical"],
    summary: "General Algebraic Modeling System built for large-scale linear, nonlinear, and mixed-integer optimization.",
    uses: ["Supply Chain", "Energy Grids", "Economics", "Operations"],
    snippet: `Variable z;\nEquation obj;\nobj.. z =E= 42;\nDisplay "Hello, GAMS!";`
  },
  {
    id: 89, name: "Modelica", categoryId: 8, year: 1997, creator: "Hilding Elmqvist & Modelica Assoc.", type: "Modeling",
    paradigms: ["Equation-based", "Acausal", "OOP"],
    summary: "Equation-based language for simulating multi-domain physical systems: mechanical, thermal, and electrical.",
    uses: ["EV Powertrains", "Robotics", "HVAC", "Digital Twins"],
    snippet: `model HelloWorld\n  Real x(start=1);\nequation\n  der(x) = -x;\nend HelloWorld;`
  },
  {
    id: 90, name: "LabVIEW G", categoryId: 8, year: 1986, creator: "National Instruments", type: "Dataflow Visual",
    paradigms: ["Graphical", "Dataflow"],
    summary: "Graphical dataflow language where engineers wire virtual instruments for lab automation and test benches.",
    uses: ["Test Benches", "DAQ Hardware", "Robotics", "Physics Labs"],
    snippet: `[String: "Hello, World!"] ---> [Indicator: Greeting]`
  },

  // 9. Historical & additional languages (91-100)
  {
    id: 91, name: "ALGOL", categoryId: 9, year: 1958, creator: "International Committee", type: "Historical",
    paradigms: ["Imperative", "Block-structured"],
    summary: "Influential algorithmic language that invented block structure and inspired C, Pascal, and Java.",
    uses: ["Algorithm Publishing", "CS History", "Compiler Design"],
    snippet: `BEGIN\n  COMMENT Hello in ALGOL 60;\n  OUTSTRING(1, "Hello, World!");\nEND`
  },
  {
    id: 92, name: "BCPL", categoryId: 9, year: 1967, creator: "Martin Richards", type: "Historical",
    paradigms: ["Procedural", "Typeless"],
    summary: "Direct ancestor of B and C, introducing curly-brace-like blocks and single-word memory models.",
    uses: ["Compiler History", "Early OS", "C Lineage"],
    snippet: `GET "libhdr"\n\nLET start() = VALOF {\n    writes("Hello, World!*N")\n    RESULTIS 0\n}`
  },
  {
    id: 93, name: "B", categoryId: 9, year: 1969, creator: "Ken Thompson & Dennis Ritchie", type: "Historical",
    paradigms: ["Procedural", "Typeless"],
    summary: "Bell Labs' stripped-down successor to BCPL that directly evolved into the C programming language.",
    uses: ["Early Unix", "CS History", "C Ancestor"],
    snippet: `main() {\n    putchar('Hi');\n    putchar('*n');\n}`
  },
  {
    id: 94, name: "PL/I", categoryId: 9, year: 1964, creator: "IBM", type: "Historical",
    paradigms: ["Imperative", "Multi-purpose"],
    summary: "Ambitious IBM language aiming to unify Fortran's scientific power with COBOL's business features.",
    uses: ["Mainframes", "Legacy Enterprise", "Systems History"],
    snippet: `HELLO: PROCEDURE OPTIONS(MAIN);\n  PUT SKIP LIST('Hello, World!');\nEND HELLO;`
  },
  {
    id: 95, name: "Modula-2", categoryId: 9, year: 1978, creator: "Niklaus Wirth", type: "Historical",
    paradigms: ["Modular", "Structured", "Systems"],
    summary: "Pascal successor adding separate compilation modules and coroutines for larger systems projects.",
    uses: ["Systems Education", "Embedded History", "Modules"],
    snippet: `MODULE Hello;\nFROM InOut IMPORT WriteString, WriteLn;\nBEGIN\n  WriteString("Hello, World!"); WriteLn;\nEND Hello.`
  },
  {
    id: 96, name: "Modula-3", categoryId: 9, year: 1988, creator: "DEC & Olivetti", type: "Historical",
    paradigms: ["OOP", "Type-safe", "Concurrent"],
    summary: "Garbage-collected, type-safe descendant of Modula-2 that strongly influenced Java and Python.",
    uses: ["Research OS", "Language Design", "Safety"],
    snippet: `MODULE Main;\nIMPORT IO;\nBEGIN\n  IO.Put("Hello, World!\\n");\nEND Main.`
  },
  {
    id: 97, name: "Eiffel", categoryId: 9, year: 1986, creator: "Bertrand Meyer", type: "Language",
    paradigms: ["OOP", "Design by Contract"],
    summary: "Object-oriented language famed for introducing Design by Contract (preconditions, postconditions, invariants).",
    uses: ["Safety-critical OOP", "Software Quality", "Academia"],
    snippet: `class HELLO\ncreate make\nfeature\n    make do print("Hello, World!%N") end\nend`
  },
  {
    id: 98, name: "Mercury", categoryId: 9, year: 1995, creator: "Zoltan Somogyi (Univ. of Melbourne)", type: "Language",
    paradigms: ["Pure Logic", "Functional", "Typed"],
    summary: "Fast, purely declarative logic/functional language designed for real-world industrial-strength software.",
    uses: ["Compilers", "Constraint Solvers", "Static Analysis"],
    snippet: `:- module hello.\n:- interface.\n:- import_module io.\n:- pred main(io::di, io::uo) is det.\n:- implementation.\nmain(!IO) :- io.write_string("Hello, World!\\n", !IO).`
  },
  {
    id: 99, name: "Pony", categoryId: 9, year: 2015, creator: "Sylvan Clebsch", type: "Language",
    paradigms: ["Actor", "Capability-secure", "Compiled"],
    summary: "Open-source actor-model language guaranteeing data-race freedom and deadlock freedom at compile time.",
    uses: ["Concurrent Services", "Low-latency Streaming", "Actors"],
    snippet: `actor Main\n  new create(env: Env) =>\n    env.out.print("Hello, World!")`
  },
  {
    id: 100, name: "Red", categoryId: 9, year: 2011, creator: "Nenad Rakočević", type: "Language",
    paradigms: ["Full-stack", "Homoiconic", "Rebol-like"],
    summary: "Next-gen Rebol-inspired language designed to span everything from low-level systems to native GUIs.",
    uses: ["Native GUIs", "DSLs", "Full-stack Prototypes"],
    snippet: `Red [Title: "Hello"]\nprint "Hello, World!"`
  }
];
