// js/main.js
console.log("GameZone Platform Loaded!");

// بيانات الألعاب
const gamesDatabase = {
  action: [
    { 
      id: 1,
      title: "Battle Storm", 
      category: "action",
      price: 29.99,
      release: "2025-03-15",
      rating: 4.7,
      description: "Intense first-person shooter set in a dystopian future",
      cover: "assets/images/battle-storm-cover.jpg",
      screenshots: [
        "assets/images/battle-storm-1.jpg",
        "assets/images/battle-storm-2.jpg",
        "assets/images/battle-storm-3.jpg"
      ],
      requirements: {
        min: {
          os: "Windows 10 64-bit",
          processor: "Intel i5-10400F",
          memory: "12GB RAM",
          graphics: "NVIDIA GTX 1660 Super",
          storage: "45GB"
        },
        rec: {
          os: "Windows 11 64-bit",
          processor: "Intel i7-11700K",
          memory: "16GB RAM",
          graphics: "NVIDIA RTX 3060",
          storage: "45GB SSD"
        }
      }
    },
    { 
      id: 2,
      title: "Warzone X", 
      category: "action",
      price: 34.99,
      release: "2025-04-22",
      rating: 4.6,
      description: "Next-gen battle royale experience",
      cover: "assets/images/warzone-x-cover.jpg",
      screenshots: [
        "assets/images/warzone-1.jpg",
        "assets/images/warzone-2.jpg"
      ],
      requirements: {
        min: {
          os: "Windows 10 64-bit",
          processor: "Intel i5-11600K",
          memory: "16GB RAM",
          graphics: "NVIDIA RTX 2060",
          storage: "60GB"
        },
        rec: {
          os: "Windows 11 64-bit",
          processor: "Intel i7-12700K",
          memory: "32GB RAM",
          graphics: "NVIDIA RTX 3070",
          storage: "60GB NVMe"
        }
      }
    }
  ],
  sports: [
    { 
      id: 3,
      title: "Super Kick", 
      category: "sports",
      price: 24.99,
      release: "2025-02-10",
      rating: 4.5,
      description: "Arcade-style soccer with special moves",
      cover: "assets/images/super-kick-cover.jpg",
      screenshots: [
        "assets/images/super-kick-1.jpg",
        "assets/images/super-kick-2.jpg"
      ],
      requirements: {
        min: {
          os: "Windows 10 64-bit",
          processor: "Intel i5-9400F",
          memory: "8GB RAM",
          graphics: "NVIDIA GTX 1050 Ti",
          storage: "30GB"
        },
        rec: {
          os: "Windows 11 64-bit",
          processor: "Intel i5-11400F",
          memory: "16GB RAM",
          graphics: "NVIDIA GTX 1660",
          storage: "30GB SSD"
        }
      }
    },
    { 
      id: 4,
      title: "BasketPro", 
      category: "sports",
      price: 27.99,
      release: "2025-05-18",
      rating: 4.4,
      description: "Professional basketball simulation",
      cover: "assets/images/basketpro-cover.jpg",
      screenshots: [
        "assets/images/basketpro-1.jpg",
        "assets/images/basketpro-2.jpg"
      ],
      requirements: {
        min: {
          os: "Windows 10 64-bit",
          processor: "Intel i5-8400",
          memory: "8GB RAM",
          graphics: "NVIDIA GTX 1060",
          storage: "35GB"
        },
        rec: {
          os: "Windows 11 64-bit",
          processor: "Intel i5-11400F",
          memory: "16GB RAM",
          graphics: "NVIDIA RTX 2060",
          storage: "35GB SSD"
        }
      }
    }
  ],
  adventure: [
    { 
      id: 5,
      title: "Lost Kingdom", 
      category: "adventure",
      price: 39.99,
      release: "2025-01-05",
      rating: 4.8,
      description: "Open-world fantasy RPG",
      cover: "assets/images/lost-kingdom-cover.jpg",
      screenshots: [
        "assets/images/lost-kingdom-1.jpg",
        "assets/images/lost-kingdom-2.jpg",
        "assets/images/lost-kingdom-3.jpg"
      ],
      requirements: {
        min: {
          os: "Windows 10 64-bit",
          processor: "Intel i5-10400F",
          memory: "12GB RAM",
          graphics: "NVIDIA GTX 1660",
          storage: "50GB"
        },
        rec: {
          os: "Windows 11 64-bit",
          processor: "Intel i7-11700K",
          memory: "16GB RAM",
          graphics: "NVIDIA RTX 3060 Ti",
          storage: "50GB SSD"
        }
      }
    },
    { 
      id: 6,
      title: "Jungle Quest", 
      category: "adventure",
      price: 19.99,
      release: "2025-03-30",
      rating: 4.3,
      description: "Exploration game in mysterious jungles",
      cover: "assets/images/jungle-quest-cover.jpg",
      screenshots: [
        "assets/images/jungle-quest-1.jpg",
        "assets/images/jungle-quest-2.jpg"
      ],
      requirements: {
        min: {
          os: "Windows 10 64-bit",
          processor: "Intel i3-10100",
          memory: "8GB RAM",
          graphics: "NVIDIA GTX 1050",
          storage: "25GB"
        },
        rec: {
          os: "Windows 11 64-bit",
          processor: "Intel i5-11400F",
          memory: "12GB RAM",
          graphics: "NVIDIA GTX 1650",
          storage: "25GB SSD"
        }
      }
    }
  ],
  strategy: [
    { 
      id: 7,
      title: "Empire Builder", 
      category: "strategy",
      price: 29.99,
      release: "2025-04-15",
      rating: 4.7,
      description: "Historical civilization building",
      cover: "assets/images/empire-builder-cover.jpg",
      screenshots: [
        "assets/images/empire-builder-1.jpg",
        "assets/images/empire-builder-2.jpg"
      ],
      requirements: {
        min: {
          os: "Windows 10 64-bit",
          processor: "Intel i5-8400",
          memory: "8GB RAM",
          graphics: "NVIDIA GTX 1050 Ti",
          storage: "20GB"
        },
        rec: {
          os: "Windows 11 64-bit",
          processor: "Intel i5-11400F",
          memory: "16GB RAM",
          graphics: "NVIDIA GTX 1660",
          storage: "20GB SSD"
        }
      }
    },
    { 
      id: 8,
      title: "Brain Wars", 
      category: "strategy",
      price: 22.99,
      release: "2025-02-28",
      rating: 4.5,
      description: "Puzzle-based strategy game",
      cover: "assets/images/brain-wars-cover.jpg",
      screenshots: [
        "assets/images/brain-wars-1.jpg",
        "assets/images/brain-wars-2.jpg"
      ],
      requirements: {
        min: {
          os: "Windows 10 64-bit",
          processor: "Intel i3-10100",
          memory: "6GB RAM",
          graphics: "Integrated",
          storage: "10GB"
        },
        rec: {
          os: "Windows 11 64-bit",
          processor: "Intel i5-10400F",
          memory: "8GB RAM",
          graphics: "NVIDIA GTX 1050",
          storage: "10GB SSD"
        }
      }
    }
  ]
};

// دالة للبحث عن لعبة بواسطة ID
function getGameById(id) {
  for (const category in gamesDatabase) {
    const game = gamesDatabase[category].find(g => g.id === parseInt(id));
    if (game) return game;
  }
  return null;
}

// فلترة وعرض الألعاب حسب الفئة
document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("categorySelect");
  const container = document.getElementById("gamesContainer");
  
  function displayGames(category) {
    if (!container) return;
    
    container.innerHTML = "";
    const games = category === "all" 
      ? Object.values(gamesDatabase).flat() 
      : gamesDatabase[category] || [];
    
    games.forEach(game => {
      const gameCard = document.createElement("div");
      gameCard.className = "game-card";
      gameCard.innerHTML = `
        <img src="${game.cover}" alt="${game.title}" loading="lazy">
        <h3>${game.title}</h3>
        <p>${game.category.charAt(0).toUpperCase() + game.category.slice(1)} | ⭐${game.rating}</p>
        <a href="details.html?id=${game.id}" class="btn">View Details</a>
      `;
      container.appendChild(gameCard);
    });
  }
  
  if (select) {
    displayGames("all");
    select.addEventListener("change", (e) => {
      displayGames(e.target.value);
    });
  }
  
  // معالجة تسجيل الدخول
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const email = document.querySelector('#loginForm input[type="email"]').value;
        const password = document.querySelector('#loginForm input[type="password"]').value;
    
        // التحقق من بيانات المدير
        if (email === "admin@gamezone.com" && password === "admin123") {
            localStorage.setItem("userRole", "admin");
            window.location.href = "admin.html";
            return;
        }
        
        // التحقق من المستخدمين المسجلين
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            localStorage.setItem("user", JSON.stringify({ username: user.username, email: user.email }));
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid email or password!");
        }
    });
}
  
  // معالجة التسجيل
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const username = document.querySelector('#registerForm input[type="text"]').value;
      const email = document.querySelector('#registerForm input[type="email"]').value;
      const password = document.querySelectorAll('#registerForm input[type="password"]')[0].value;
      const confirmPassword = document.querySelectorAll('#registerForm input[type="password"]')[1].value;
      
      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }
      
      localStorage.setItem("user", JSON.stringify({ username, email }));
      window.location.href = "dashboard.html";
    });
  }
  
  // تحميل تفاصيل اللعبة إذا كانت الصفحة تحتوي على gameId
  const urlParams = new URLSearchParams(window.location.search);
  const gameId = urlParams.get("id");
  
  if (gameId && document.getElementById("gameTitle")) {
    const game = getGameById(gameId);
    if (game) {
      document.getElementById("gameTitle").textContent = game.title;
      document.getElementById("gameIdDisplay").textContent = game.id;
      document.getElementById("gameCategory").textContent = game.category.charAt(0).toUpperCase() + game.category.slice(1);
      document.getElementById("gameRelease").textContent = game.release;
      document.getElementById("gamePrice").textContent = `$${game.price}`;
      document.getElementById("gameRating").textContent = `⭐ ${game.rating}`;
      document.getElementById("gameDescription").textContent = game.description;
      
      if (document.getElementById("gameCover")) {
        document.getElementById("gameCover").src = game.cover;
        document.getElementById("gameCover").alt = game.title + " Cover";
      }
      
      if (document.getElementById("minRequirements")) {
        document.getElementById("minRequirements").innerHTML = `
          <li>OS: ${game.requirements.min.os}</li>
          <li>Processor: ${game.requirements.min.processor}</li>
          <li>Memory: ${game.requirements.min.memory}</li>
          <li>Graphics: ${game.requirements.min.graphics}</li>
          <li>Storage: ${game.requirements.min.storage}</li>
        `;
      }
      
      if (document.getElementById("recRequirements")) {
        document.getElementById("recRequirements").innerHTML = `
          <li>OS: ${game.requirements.rec.os}</li>
          <li>Processor: ${game.requirements.rec.processor}</li>
          <li>Memory: ${game.requirements.rec.memory}</li>
          <li>Graphics: ${game.requirements.rec.graphics}</li>
          <li>Storage: ${game.requirements.rec.storage}</li>
        `;
      }
      
      if (document.getElementById("gameMedia")) {
        const mediaContainer = document.getElementById("gameMedia");
        mediaContainer.innerHTML = game.screenshots.map(img => `
          <img src="${img}" alt="${game.title} Screenshot" loading="lazy">
        `).join("");
      }
      
      document.title = `${game.title} | GameZone`;
    } else {
      window.location.href = "category.html";
    }
  }
  
  // معالجة المقارنة بين الألعاب
  const compareGame1 = urlParams.get("game1");
  const compareGame2 = urlParams.get("game2");
  
  if (compareGame1 || compareGame2) {
    if (compareGame1) loadGameComparison("game1", compareGame1);
    if (compareGame2) loadGameComparison("game2", compareGame2);
  }
  
  function loadGameComparison(target, gameId) {
    const game = getGameById(gameId);
    if (!game) return;
    
    const container = document.getElementById(target);
    if (!container) return;
    
    container.innerHTML = `
      <img src="${game.cover}" alt="${game.title}">
      <h3>${game.title}</h3>
      <p>${game.category.charAt(0).toUpperCase() + game.category.slice(1)} | ${game.release}</p>
      <p>⭐ ${game.rating}</p>
      <p>$${game.price}</p>
      <a href="details.html?id=${game.id}" class="btn">View Details</a>
    `;
    
    document.getElementById(`${target}Header`).textContent = game.title;
    document.getElementById(`${target}Genre`).textContent = game.category.charAt(0).toUpperCase() + game.category.slice(1);
    document.getElementById(`${target}Release`).textContent = game.release;
    document.getElementById(`${target}Price`).textContent = `$${game.price}`;
    document.getElementById(`${target}Rating`).textContent = `⭐ ${game.rating}`;
  }
  
  // تحميل بيانات لوحة التحكم
  if (document.getElementById("welcomeUser")) {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      window.location.href = "login.html";
    } else {
      document.getElementById("welcomeUser").textContent = `Welcome, ${user.username || user.email.split("@")[0]}!`;
    }
  }
  
  // التحقق من صلاحيات الأدمن
  if (document.querySelector(".admin-dashboard")) {
    if (localStorage.getItem("userRole") !== "admin") {
      window.location.href = "login.html";
    }
  }
});