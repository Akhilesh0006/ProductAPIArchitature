# ASP.NET Core MVC - Detailed Video Scripts (Line by Line)

## Video 1: "ASP.NET Core MVC vs ASP.NET Framework - Why You Should Care"
**Duration**: 10 minutes
**Target**: Beginners confused about which to learn

---

### INTRO (0:00-0:45)

**[VISUAL: Show two logos - ASP.NET Framework vs ASP.NET Core]**

**SCRIPT**:
```
"Hey everyone! If you're learning ASP.NET in 2024 and still using 
the old ASP.NET Framework, I have some news for you...

You're wasting your time.

In this video, I'm going to show you exactly why ASP.NET Core is 
the future, and why you should be learning it instead.

By the end of this video, you'll understand:
- The key differences between Framework and Core
- Why Core is better
- Why Framework is basically dead
- What you should learn in 2024

Let's dive in!"
```

**[VISUAL: Animated text showing the 4 points]**

---

### SECTION 1: What's the Difference? (0:45-3:00)

**[VISUAL: Timeline showing ASP.NET history]**

**SCRIPT**:
```
"First, let's understand what we're talking about.

ASP.NET Framework - released in 2002 - is the OLD version.
It only runs on Windows.
It's built on the .NET Framework.
It's basically dead. Microsoft stopped supporting it.

ASP.NET Core - released in 2016 - is the NEW version.
It runs on Windows, Linux, and Mac.
It's built on .NET Core (now just called .NET).
It's actively maintained and updated.

Think of it like this:
- ASP.NET Framework is like Windows XP
- ASP.NET Core is like Windows 11

You wouldn't build a new app on Windows XP, right?
Same thing here."
```

**[VISUAL: Show comparison table]**
```
Feature                 | Framework | Core
Cross-Platform         | No        | Yes
Performance            | Slow      | Fast
Active Development     | No        | Yes
Modern Features        | No        | Yes
Cloud Ready            | No        | Yes
Microservices Ready    | No        | Yes
```

---

### SECTION 2: Performance Comparison (3:00-5:30)

**[VISUAL: Show benchmark results]**

**SCRIPT**:
```
"Let me show you something that will blow your mind.

Here are actual benchmark results from TechEmpower.

ASP.NET Core is consistently in the TOP 5 fastest web frameworks.
ASP.NET Framework? It's not even in the top 50.

Let me show you the numbers:

ASP.NET Core can handle 1.2 MILLION requests per second.
ASP.NET Framework can handle maybe 50,000 requests per second.

That's 24x faster!

Why is it so much faster?

1. Core is built from scratch for performance
2. Framework was built in 2002 - it's old
3. Core uses modern async/await patterns
4. Core is optimized for cloud

If you're building an app that needs to scale,
ASP.NET Core is the only choice."
```

**[VISUAL: Show benchmark graph with Core at top]**

---

### SECTION 3: Cross-Platform Support (5:30-7:00)

**[VISUAL: Show Windows, Linux, Mac logos]**

**SCRIPT**:
```
"Here's another huge difference.

ASP.NET Framework only runs on Windows.
If you want to deploy to Linux or Mac, you're stuck.

ASP.NET Core runs on Windows, Linux, and Mac.

Why does this matter?

1. Cloud servers are mostly Linux
2. Docker containers are mostly Linux
3. Kubernetes is mostly Linux
4. Microservices are mostly Linux

If you're using Framework, you're paying extra for Windows servers.
If you're using Core, you can use cheap Linux servers.

That's a HUGE cost difference.

Plus, Core is open source.
You can see the source code.
You can contribute to it.
You can fork it if you want.

Framework is closed source.
You're stuck with what Microsoft gives you."
```

**[VISUAL: Show cost comparison - Windows vs Linux servers]**

---

### SECTION 4: Modern Features (7:00-8:30)

**[VISUAL: Show feature list]**

**SCRIPT**:
```
"ASP.NET Core has features that Framework doesn't have.

1. Dependency Injection - built-in
   Framework: You need a third-party library
   Core: It's built-in

2. Configuration Management - built-in
   Framework: You need to write it yourself
   Core: It's built-in

3. Logging - built-in
   Framework: You need a third-party library
   Core: It's built-in

4. Health Checks - built-in
   Framework: You need to write it yourself
   Core: It's built-in

5. Middleware Pipeline - modern
   Framework: Old-style HTTP modules
   Core: Clean, modern middleware

6. Async/Await - first-class support
   Framework: Bolted on later
   Core: Built from the ground up

These aren't just nice-to-haves.
These are essential for modern applications.

If you're using Framework, you're writing a lot of boilerplate code
that Core developers get for free."
```

---

### SECTION 5: The Real Question (8:30-9:15)

**[VISUAL: Show question mark]**

**SCRIPT**:
```
"So here's the real question:

Why would you learn ASP.NET Framework in 2024?

The answer is: You shouldn't.

Unless you're maintaining legacy code,
there's no reason to learn Framework.

If you're starting a new project, use Core.
If you're learning ASP.NET for the first time, learn Core.
If you're interviewing for a job, they want Core.

Framework is dead.
Core is the future.

And honestly? Core is better in every way.
It's faster.
It's more modern.
It's more scalable.
It's more secure.

There's literally no reason to use Framework anymore."
```

---

### OUTRO (9:15-10:00)

**[VISUAL: Show subscribe button animation]**

**SCRIPT**:
```
"So here's what you should do:

If you're learning ASP.NET, start with Core.
If you're using Framework, start migrating to Core.
If you're interviewing, study Core.

In the next video, I'm going to show you how to set up 
ASP.NET Core and build your first application.

If you found this helpful, please like and subscribe.
And let me know in the comments - are you still using Framework?
Or have you already switched to Core?

Thanks for watching, and I'll see you in the next video!"
```

**[VISUAL: Show next video thumbnail]**

---

---

## Video 2: "Dependency Injection in ASP.NET Core - The RIGHT Way"
**Duration**: 12 minutes
**Target**: Beginners confused about DI

---

### INTRO (0:00-1:00)

**[VISUAL: Show code with tight coupling]**

**SCRIPT**:
```
"Most ASP.NET developers don't understand Dependency Injection.

They think it's optional.
They think it's complicated.
They think it's just for 'enterprise' applications.

They're wrong.

Dependency Injection is the foundation of professional code.
It's not optional.
It's not complicated.
And it's not just for enterprise.

In this video, I'm going to show you:
- What Dependency Injection actually is
- Why it matters
- How to use it in ASP.NET Core
- Real-world examples

And by the end, you'll understand why DI is essential.

Let's go!"
```

---

### SECTION 1: The Problem (1:00-3:30)

**[VISUAL: Show code with tight coupling]**

**SCRIPT**:
```
"Let me show you the problem that Dependency Injection solves.

Here's a typical controller without DI:

[SHOW CODE]
public class UserController : Controller
{
    private UserService _userService;
    
    public UserController()
    {
        _userService = new UserService();
    }
    
    public IActionResult GetUser(int id)
    {
        var user = _userService.GetUser(id);
        return Ok(user);
    }
}

This looks fine, right?

But there's a huge problem here.

The controller is TIGHTLY COUPLED to UserService.

What does that mean?

It means:
1. The controller creates the UserService
2. The controller depends on UserService
3. You can't test the controller without UserService
4. You can't swap UserService for a different implementation

Let me show you why this is a problem.

Let's say you want to test this controller.

[SHOW CODE]
[Test]
public void TestGetUser()
{
    var controller = new UserController();
    var result = controller.GetUser(1);
    
    Assert.NotNull(result);
}

This test will:
1. Create a UserService
2. Connect to the database
3. Query the database
4. Return real data

This is NOT a unit test.
This is an integration test.

And it's slow.
And it's fragile.
And it's not testing the controller - it's testing the database.

What if you want to test the controller logic without the database?

You can't.

Because the controller creates the UserService.
And UserService connects to the database.

This is the problem that Dependency Injection solves."
```

---

### SECTION 2: The Solution (3:30-6:00)

**[VISUAL: Show code with DI]**

**SCRIPT**:
```
"Here's the solution: Dependency Injection.

Instead of the controller creating the UserService,
we INJECT it into the controller.

[SHOW CODE]
public class UserController : Controller
{
    private IUserService _userService;
    
    public UserController(IUserService userService)
    {
        _userService = userService;
    }
    
    public IActionResult GetUser(int id)
    {
        var user = _userService.GetUser(id);
        return Ok(user);
    }
}

Notice the difference?

1. We're using an INTERFACE (IUserService)
2. We're not creating the service
3. We're receiving it as a parameter

This is Dependency Injection.

Now, let's test this:

[SHOW CODE]
[Test]
public void TestGetUser()
{
    // Create a mock service
    var mockService = new Mock<IUserService>();
    mockService.Setup(s => s.GetUser(1))
        .Returns(new User { Id = 1, Name = 'John' });
    
    // Inject the mock
    var controller = new UserController(mockService.Object);
    
    // Test
    var result = controller.GetUser(1);
    
    Assert.NotNull(result);
}

Now we can:
1. Create a mock service
2. Inject it into the controller
3. Test the controller logic
4. No database needed
5. Fast test
6. Reliable test

This is a real unit test.

And this is why Dependency Injection matters."
```

---

### SECTION 3: How ASP.NET Core Does It (6:00-8:30)

**[VISUAL: Show Startup.cs or Program.cs]**

**SCRIPT**:
```
"ASP.NET Core has built-in Dependency Injection.

You don't need a third-party library.
It's built-in.

Here's how you use it:

In Program.cs (or Startup.cs in older versions):

[SHOW CODE]
var builder = WebApplication.CreateBuilder(args);

// Register services
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IUserRepository, UserRepository>();

var app = builder.Build();

app.MapControllers();

app.Run();

What's happening here?

1. We're telling ASP.NET Core about our services
2. We're saying: 'When someone asks for IUserService, give them UserService'
3. We're saying: 'When someone asks for IUserRepository, give them UserRepository'

Then, when a controller needs a service:

[SHOW CODE]
public class UserController : Controller
{
    private IUserService _userService;
    
    public UserController(IUserService userService)
    {
        _userService = userService;
    }
}

ASP.NET Core automatically:
1. Sees that UserController needs IUserService
2. Looks up IUserService in the service container
3. Finds UserService
4. Creates an instance of UserService
5. Passes it to the controller

This is called 'Constructor Injection'.

And it's automatic.

You don't have to do anything.

ASP.NET Core handles it for you."
```

---

### SECTION 4: Service Lifetimes (8:30-10:30)

**[VISUAL: Show three service lifetimes]**

**SCRIPT**:
```
"There's one more important thing to understand: Service Lifetimes.

When you register a service, you need to specify its lifetime.

There are three options:

1. TRANSIENT
   [SHOW CODE]
   builder.Services.AddTransient<IUserService, UserService>();
   
   What it means:
   - A new instance is created every time
   - Every request gets a new instance
   - Every injection gets a new instance
   
   When to use:
   - Stateless services
   - Services that are cheap to create
   - Services that don't hold state
   
   Example:
   - Logger
   - Validator
   - Mapper

2. SCOPED
   [SHOW CODE]
   builder.Services.AddScoped<IUserService, UserService>();
   
   What it means:
   - One instance per request
   - All injections in the same request get the same instance
   - Different requests get different instances
   
   When to use:
   - Database context
   - Unit of work
   - Request-specific state
   
   Example:
   - DbContext
   - Repository
   - Service that uses DbContext

3. SINGLETON
   [SHOW CODE]
   builder.Services.AddSingleton<IUserService, UserService>();
   
   What it means:
   - One instance for the entire application lifetime
   - All requests share the same instance
   - Created once, used forever
   
   When to use:
   - Stateless services
   - Configuration
   - Cache
   
   Example:
   - Configuration
   - Cache
   - Logger factory

Most of the time, you'll use SCOPED.

Because you want a new DbContext for each request.

But you need to understand all three."
```

---

### OUTRO (10:30-12:00)

**[VISUAL: Show key takeaways]**

**SCRIPT**:
```
"Here's what you need to remember:

1. Dependency Injection is NOT optional
2. It makes your code testable
3. It makes your code maintainable
4. ASP.NET Core has it built-in
5. Use SCOPED for most services
6. Use TRANSIENT for stateless services
7. Use SINGLETON for shared state

In the next video, I'm going to show you how to use 
Dependency Injection with Entity Framework Core.

We're going to build a real application with proper DI.

If you found this helpful, please like and subscribe.

And let me know in the comments - are you using DI in your projects?

Thanks for watching!"
```

---

---

## Video 3: "Entity Framework Core - Query Optimization That Actually Matters"
**Duration**: 12 minutes
**Target**: Developers with slow queries

---

### INTRO (0:00-1:00)

**[VISUAL: Show slow query animation]**

**SCRIPT**:
```
"Your Entity Framework queries are probably slow.

And you don't even know it.

Most developers write queries that work,
but they don't optimize them.

They don't know about:
- N+1 queries
- Eager loading
- Lazy loading
- Query projection
- Compiled queries

And their applications are slow because of it.

In this video, I'm going to show you:
- The most common query mistakes
- How to identify slow queries
- How to optimize them
- Real-world examples

By the end, your queries will be 10x faster.

Let's go!"
```

---

### SECTION 1: The N+1 Problem (1:00-3:30)

**[VISUAL: Show database queries]**

**SCRIPT**:
```
"Let me show you the most common query mistake: N+1 queries.

Here's a typical scenario:

You have Users and Orders.
One user has many orders.

[SHOW CODE]
var users = dbContext.Users.ToList();

foreach (var user in users)
{
    var orders = dbContext.Orders
        .Where(o => o.UserId == user.Id)
        .ToList();
    
    Console.WriteLine($'{user.Name}: {orders.Count} orders');
}

This looks fine, right?

But let's see what's happening in the database.

Query 1: SELECT * FROM Users
Result: 100 users

Then, for each user:
Query 2: SELECT * FROM Orders WHERE UserId = 1
Query 3: SELECT * FROM Orders WHERE UserId = 2
Query 4: SELECT * FROM Orders WHERE UserId = 3
...
Query 101: SELECT * FROM Orders WHERE UserId = 100

That's 101 queries!

For 100 users, we're making 101 database queries.

This is called the N+1 problem.

N = number of users (100)
+1 = the initial query

If you have 1000 users, that's 1001 queries.

This will destroy your performance.

And most developers don't even know it's happening.

Let me show you how to see this."
```

---

### SECTION 2: Identifying Slow Queries (3:30-5:30)

**[VISUAL: Show SQL logging]**

**SCRIPT**:
```
"How do you know if you have N+1 queries?

You need to see the SQL that Entity Framework is generating.

Here's how:

[SHOW CODE]
var options = new DbContextOptionsBuilder<AppDbContext>()
    .UseSqlServer(connectionString)
    .LogTo(Console.WriteLine)
    .Build();

var dbContext = new AppDbContext(options);

Now, every query will be logged to the console.

Let's run our code again:

[SHOW OUTPUT]
SELECT [u].[Id], [u].[Name] FROM [Users] AS [u]
SELECT [o].[Id], [o].[UserId], [o].[OrderDate] FROM [Orders] AS [o] WHERE [o].[UserId] = 1
SELECT [o].[Id], [o].[UserId], [o].[OrderDate] FROM [Orders] AS [o] WHERE [o].[UserId] = 2
SELECT [o].[Id], [o].[UserId], [o].[OrderDate] FROM [Orders] AS [o] WHERE [o].[UserId] = 3
...

See? 101 queries.

This is the N+1 problem.

Now, let's fix it."
```

---

### SECTION 3: The Solution - Eager Loading (5:30-8:00)

**[VISUAL: Show Include() method]**

**SCRIPT**:
```
"The solution is called 'Eager Loading'.

Instead of loading users first, then orders,
we load everything in one query.

[SHOW CODE]
var users = dbContext.Users
    .Include(u => u.Orders)
    .ToList();

foreach (var user in users)
{
    Console.WriteLine($'{user.Name}: {user.Orders.Count} orders');
}

That's it.

One line: .Include(u => u.Orders)

Now let's see the SQL:

[SHOW OUTPUT]
SELECT [u].[Id], [u].[Name], [o].[Id], [o].[UserId], [o].[OrderDate]
FROM [Users] AS [u]
LEFT JOIN [Orders] AS [o] ON [u].[Id] = [o].[UserId]

One query!

Instead of 101 queries, we have 1 query.

That's 100x faster.

And the code is simpler.

This is the power of eager loading.

But wait, there's more.

What if you have nested relationships?

[SHOW CODE]
var users = dbContext.Users
    .Include(u => u.Orders)
        .ThenInclude(o => o.OrderItems)
    .ToList();

Now we're loading:
- Users
- Orders for each user
- OrderItems for each order

All in one query.

This is called 'chaining includes'.

And it's incredibly powerful."
```

---

### SECTION 4: Query Projection (8:00-10:00)

**[VISUAL: Show Select() method]**

**SCRIPT**:
```
"Here's another optimization: Query Projection.

Let's say you don't need all the data.

You only need the user name and order count.

[SHOW CODE - WRONG WAY]
var users = dbContext.Users
    .Include(u => u.Orders)
    .ToList()
    .Select(u => new
    {
        u.Name,
        OrderCount = u.Orders.Count
    })
    .ToList();

This loads ALL user data and ALL order data,
then filters it in memory.

That's inefficient.

Here's the right way:

[SHOW CODE - RIGHT WAY]
var users = dbContext.Users
    .Select(u => new
    {
        u.Name,
        OrderCount = u.Orders.Count
    })
    .ToList();

Now, the SQL is:

[SHOW OUTPUT]
SELECT [u].[Name], COUNT(*) AS [OrderCount]
FROM [Users] AS [u]
LEFT JOIN [Orders] AS [o] ON [u].[Id] = [o].[UserId]
GROUP BY [u].[Name]

The database does the filtering.
You only get the data you need.

This is called 'query projection'.

And it's much faster."
```

---

### OUTRO (10:00-12:00)

**[VISUAL: Show optimization summary]**

**SCRIPT**:
```
"Here's what you need to remember:

1. Always check your SQL queries
2. Use .Include() for related data
3. Use .ThenInclude() for nested data
4. Use .Select() for projection
5. Avoid N+1 queries
6. Load only the data you need

In the next video, I'm going to show you:
- Compiled queries for even better performance
- Async queries
- Query caching

If you found this helpful, please like and subscribe.

And let me know in the comments - have you had N+1 query problems?

Thanks for watching!"
```

---

**Total Scripts**: 3 videos × 12 minutes = 36 minutes of content
**Production Time**: ~15-20 hours per video (including editing)
**Total Production Time**: ~45-60 hours for 3 videos

These scripts are designed to:
✅ Hook viewers immediately
✅ Show real problems
✅ Explain why it matters
✅ Show the wrong way
✅ Show the right way
✅ Provide real code examples
✅ End with a strong call to action
