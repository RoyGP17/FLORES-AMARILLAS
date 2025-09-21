onload = () =>{
        document.body.classList.remove("container");
};

// ...existing code...

document.addEventListener('click', function(e) {
    const flower = document.createElement('div');
    flower.className = 'mini-flower';
    flower.style.left = `${e.clientX - 15}px`;
    flower.style.top = `${e.clientY - 15}px`;
    document.body.appendChild(flower);

    setTimeout(() => {
        flower.remove();
    }, 1200);
});