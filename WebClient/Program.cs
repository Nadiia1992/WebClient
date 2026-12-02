var builder = WebApplication.CreateBuilder(args);

var app = builder.Build();

app.UseStaticFiles(); 

app.UseHttpsRedirection();

app.Run();