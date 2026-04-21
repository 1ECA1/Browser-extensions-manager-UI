const sunIcon = document.getElementById('sun');
const toggleIcons = document.querySelectorAll('.fa');
const removeButtons = document.querySelectorAll('.del-btn');
const filterButtons = document.querySelectorAll('.btn-second button');
const allContent = document.querySelectorAll('.content')


sunIcon.addEventListener('click', function(){
    document.body.classList.toggle('light-mode')
    if ( document.body.classList.contains('light-mode')) {
        this.src = './assets/images/icon-moon.svg'
    }else {
       this.src ='./assets/images/icon-sun.svg'
    //    document.body.style.backgroundImage = `linear-gradient(180deg, #040918 0%, #091540 100%)`
    }
})

toggleIcons.forEach(icon => {
    icon.addEventListener('click', function() {
        if (this.classList.contains('fa-toggle-on')) {
            this.classList.replace('fa-toggle-on', 'fa-toggle-off');
            this.style.color = "hsl(0, 0%, 93%)";
            this.closest('.content').setAttribute('data-status', 'inactive');
        } else{
            this.classList.replace('fa-toggle-off', 'fa-toggle-on');
            this.style.color = "hsl(3, 71%, 56%)";
            this.closest('.content').setAttribute('data-status', 'active');
        }

    });

});

removeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        this.closest('.content').remove();
    });
});


filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {

        filterButtons.forEach(b => {
            b.style.backgroundColor = ""; 
            b.style.color = ""; 
        });

      
        this.style.backgroundColor = "hsl(3, 71%, 56%)"; 
        this.style.color = "white";

      
        const filter = this.textContent.toLowerCase();
        allContent.forEach(item => {
            const status = item.getAttribute('data-status');
            
            if (filter === 'all') {
                item.style.display = 'flex';
            } else if (filter === status) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none'; 
            }
        });
    });
});
