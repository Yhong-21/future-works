// 作品数据
const works = [
    {
        id: 1,
        title: "我我我",
        description: "我我我",
        type: "image",
        url: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20virtual%20reality%20city%20with%20neon%20lights%20and%20flying%20vehicles&image_size=landscape_16_9"
    },
    {
        id: 2,
        title: "我我我",
        description: "我我我",
        type: "image",
        url: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=abstract%20art%20generated%20by%20artificial%20intelligence%20with%20vibrant%20colors&image_size=landscape_16_9"
    },
    {
        id: 3,
        title: "我我我",
        description: "我我我",
        type: "image",
        url: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=futuristic%20transportation%20vehicle%20with%20clean%20energy%20technology&image_size=landscape_16_9"
    },
    {
        id: 4,
        title: "我我我",
        description: "我我我",
        type: "image",
        url: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=interactive%20digital%20art%20exhibition%20with%20touch%20screens&image_size=landscape_16_9"
    },
    {
        id: 5,
        title: "我我我",
        description: "我我我",
        type: "image",
        url: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20home%20system%20with%20voice%20control%20and%20automation&image_size=landscape_16_9"
    },
    {
        id: 6,
        title: "我我我",
        description: "我我我",
        type: "image",
        url: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=quantum%20computing%20visualization%20with%20data%20visualization&image_size=landscape_16_9"
    }
];

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 生成作品展示项
    generateWorks();
    
    // 添加滚动动画
    addScrollAnimation();
    
    // 实现平滑滚动
    smoothScroll();
    
    // 添加表单提交功能
    handleFormSubmit();
});

// 生成作品展示项
function generateWorks() {
    const worksGrid = document.querySelector('.works-grid');
    
    works.forEach(work => {
        const workItem = document.createElement('div');
        workItem.className = 'work-item fade-in';
        
        let mediaElement;
        if (work.type === 'image') {
            mediaElement = `<img src="${work.url}" alt="${work.title}">`;
        } else if (work.type === 'video') {
            mediaElement = `<video src="${work.url}" controls>`;
        }
        
        workItem.innerHTML = `
            ${mediaElement}
            <h3>${work.title}</h3>
            <p>${work.description}</p>
        `;
        
        worksGrid.appendChild(workItem);
    });
}

// 添加滚动动画
function addScrollAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    const animateElements = document.querySelectorAll('.work-item, .feature');
    animateElements.forEach(element => {
        observer.observe(element);
    });
}

// 实现平滑滚动
function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 处理表单提交
function handleFormSubmit() {
    const form = document.querySelector('form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const message = form.querySelector('textarea').value;
        
        // 模拟表单提交
        console.log('Form submitted:', { name, email, message });
        
        // 显示成功消息
        alert('提交成功！感谢您的留言。');
        
        // 重置表单
        form.reset();
    });
}

// 添加鼠标移动效果
document.addEventListener('mousemove', function(e) {
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    document.body.appendChild(cursor);
    
    // 移除光标元素
    setTimeout(() => {
        cursor.remove();
    }, 1000);
});

// 添加导航栏滚动效果
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    
    if (window.scrollY > 100) {
        nav.style.background-color = 'rgba(10, 10, 18, 0.95)';
    } else {
        nav.style.background-color = 'rgba(10, 10, 18, 0.8)';
    }
});