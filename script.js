let count = 0;
let display = document.getElementById("count");
document.getElementById("plus").addEventListener("click", function()
{
    count = count + 1;
    display.innerHTML = count;

});
document.getElementById("minus").addEventListener("click", function()
{

    count = count - 1;
    display.innerHTML = count;

});
document.getElementById("reset").addEventListener("click", function()
{

    count = 0;
    display.innerHTML = count;

});