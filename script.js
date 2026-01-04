let cache;
let hits = 0;
let misses = 0;

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.map = new Map();
    }

    get(key) {
        if (!this.map.has(key)) {
            misses++;
            updateStats();
            explain(`GET(${key}) → ❌ Cache Miss. Key not found.`);
            return -1;
        }
        let value = this.map.get(key);
        this.map.delete(key);
        this.map.set(key, value);
        hits++;
        updateStats();
        explain(`GET(${key}) → ✅ Cache Hit. Moved to MRU position.`);
        return value;
    }

    put(key, value) {
        if (this.map.has(key)) {
            this.map.delete(key);
            explain(`PUT(${key}) → Updated value and moved to MRU.`);
        } else if (this.map.size >= this.capacity) {
            let lruKey = this.map.keys().next().value;
            this.map.delete(lruKey);
            explain(`PUT(${key}) → Cache full. Removed LRU key (${lruKey}).`);
        } else {
            explain(`PUT(${key}) → Added new key to cache.`);
        }
        this.map.set(key, value);
    }

    getCacheItems() {
        return Array.from(this.map.entries()).reverse();
    }
}

function setCapacity() {
    let cap = document.getElementById("capacity").value;
    if (cap <= 0) {
        alert("Enter valid capacity");
        return;
    }
    cache = new LRUCache(parseInt(cap));
    hits = misses = 0;
    updateStats();
    renderCache();
    explain(`Cache initialized with capacity ${cap}.`);
}

function put() {
    if (!cache) {
        alert("Set cache capacity first");
        return;
    }
    let key = document.getElementById("key").value;
    let value = document.getElementById("value").value;
    if (key === "" || value === "") {
        alert("Enter key and value");
        return;
    }
    cache.put(key, value);
    renderCache();
}

function get() {
    if (!cache) {
        alert("Set cache capacity first");
        return;
    }
    let key = document.getElementById("key").value;
    cache.get(key);
    renderCache();
}

function renderCache() {
    let cacheDiv = document.getElementById("cache");
    cacheDiv.innerHTML = "";
    if (!cache) return;

    let items = cache.getCacheItems();
    items.forEach(([key, value]) => {
        let div = document.createElement("div");
        div.className = "cache-item";
        div.innerText = `${key}:${value}`;
        cacheDiv.appendChild(div);
    });
}

function updateStats() {
    document.getElementById("hits").innerText = hits;
    document.getElementById("misses").innerText = misses;
}

function explain(text) {
    document.getElementById("explanation").innerText = text;
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}
