// 1. URL dan tanlangan Post ID sini ajratib olamiz
const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get('id'); // ?id=5 dan "5" ni oladi

// 2. HTML dagi kerakli qutilarni ushlab olamiz
const postDetailsDiv = document.querySelector<HTMLDivElement>('#post-details');
const postCommentsDiv = document.querySelector<HTMLDivElement>('#post-comments');

// Izoh (comment) strukturasi
interface Comment {
  id: number;
  name: string;
  email: string;
  body: string;
}

if (postId && postDetailsDiv && postCommentsDiv) {
  // Yuklanish jarayoni animatsiyasi (Loading)
  postDetailsDiv.innerHTML = '<p class="animate-pulse text-center text-gray-500 font-medium text-lg">Post yuklanmoqda...</p>';
  postCommentsDiv.innerHTML = '<p class="animate-pulse text-center text-gray-400 py-4">Izohlar yuklanmoqda...</p>';

  // 3. API dan bitta postni va uning izohlarini parallel ravishda chaqiramiz
  Promise.all([
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`).then(res => {
      if (!res.ok) throw new Error('Post topilmadi');
      return res.json();
    }),
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`).then(res => {
      if (!res.ok) throw new Error('Izohlarni yuklashda xatolik yuz berdi');
      return res.json();
    })
  ])
  .then(([post, comments]: [any, Comment[]]) => {
    
    // 4. Postning asosiy matnini HTML ga chiroyli qilib chizamiz
    postDetailsDiv.innerHTML = `
      <div class="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
        <span class="text-xs font-mono bg-violet-100 text-violet-700 px-2.5 py-1 rounded-full font-bold">POST TAFSILOTLARI</span>
        <h1 class="text-2xl font-bold text-gray-900 mt-3 capitalize">${post.title}</h1>
        <p class="text-gray-600 mt-4 leading-relaxed first-letter:capitalize text-lg">${post.body}</p>
        
        <div class="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center text-sm">
            <a href="userid.html?id=${post.userId}" class="font-semibold text-violet-600 hover:underline flex items-center gap-1">⬅️ Muallif profiliga qaytish</a>
            <a href="index.html" class="text-gray-400 hover:text-gray-600 font-medium">Bosh sahifa</a>
        </div>
      </div>
      
      <!-- Izohlar bo'limi sarlavhasi va soni -->
      <h2 class="text-xl font-bold text-gray-800 mt-8 mb-2 flex items-center gap-2">
        <span>Fikr-mulohazalar</span> 
        <span class="bg-gray-200 text-gray-700 text-xs font-bold px-2.5 py-1 rounded-full">${comments.length}</span>
      </h2>
    `;

    // 5. Kelgan izohlar (comments) massivini chiroyli blok qilib chiqaramiz
    if (comments.length === 0) {
      postCommentsDiv.innerHTML = '<p class="text-gray-500 text-center py-6">Hozircha hech qanday izoh yozilmagan.</p>';
      return;
    }

    postCommentsDiv.innerHTML = comments.map(comment => `
      <div class="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex gap-4 hover:shadow-md transition duration-200">
        <div class="w-10 h-10 rounded-full bg-gradient-to-br from-violet-50 to-indigo-50 flex-shrink-0 flex items-center justify-center text-xl shadow-inner">
          💬
        </div>
        <div class="flex flex-col gap-1 w-full">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 border-b border-gray-50 pb-1.5">
            <h4 class="text-sm font-bold text-gray-800 capitalize leading-tight truncate max-w-[280px]" title="${comment.name}">${comment.name}</h4>
            <span class="text-xs text-violet-600 font-semibold font-mono bg-violet-50 px-2 py-0.5 rounded">${comment.email}</span>
          </div>
          <p class="text-gray-600 text-sm mt-1.5 leading-relaxed first-letter:capitalize">${comment.body}</p>
        </div>
      </div>
    `).join('');

  })
  .catch(error => {
    postDetailsDiv.innerHTML = `<p class="text-red-500 text-center font-bold py-6">Xatolik: ${error.message}</p>`;
    postCommentsDiv.innerHTML = '';
  });
}
