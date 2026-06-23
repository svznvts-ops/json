// 1. URL dan parametrlarni ajratib olish
const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get('id'); // URL dagi ?id=1 dan "1" ni oladi

// 2. Elementlarni ushlab olish (HTML dagi ikkala ID ham ushlab olindi)
const detailsDiv = document.querySelector<HTMLDivElement>('#user-details');
const postsDiv = document.querySelector<HTMLDivElement>('#user-posts'); // <--- YANGI QO'SHILDI

// TypeScript xatolik bermasligi uchun Post interfeysini e'lon qilamiz
interface Post {
  id: number;
  title: string;
  body: string;
}

if (userId && detailsDiv && postsDiv) { // <--- postsDiv SHARTGA QO'SHILDI
  // Yuklanmoqda holati
  detailsDiv.innerHTML = '<p class="animate-pulse text-center text-gray-500">Foydalanuvchi ma’lumotlari yuklanmoqda...</p>';
  postsDiv.innerHTML = '<p class="animate-pulse text-center text-gray-400 col-span-2">Postlar yuklanmoqda...</p>'; // <--- YANGI

  // 3. Ikkala ma'lumotni ham parallel ravishda olib kelish
  Promise.all([
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`).then(res => {
      if (!res.ok) throw new Error('Foydalanuvchi topilmadi');
      return res.json();
    }),
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`).then(res => {
      if (!res.ok) throw new Error('Postlarni yuklashda xatolik yuz berdi');
      return res.json();
    })
  ])
  .then(([user, posts]: [any, Post[]]) => { // <--- Ikkala javob ham keldi
    
    // 4. Eski profil ma'lumotlarini o'zgarishsiz HTML ga chiqarish
    detailsDiv.innerHTML = `
      <div class="bg-white p-6 rounded-2xl shadow-md max-w-md mx-auto mt-10">
        <h1 class="text-2xl font-bold mb-2">${user.name}</h1>
        <p class="text-gray-600">@${user.username}</p>
        <div class="mt-4 space-y-2">
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Telefon:</strong> ${user.phone}</p>
          <p><strong>Kompaniya:</strong> ${user.company.name}</p>
          <p><strong>Shahar:</strong> ${user.address.city}</p>
        </div>
        <a href="index.html" class="mt-6 inline-block text-violet-600 hover:underline">⬅️ Ortga qaytish</a>
      </div>
    `;

    // 5. Kelgan postlar massivini .map() yordamida yangi qutiga chizish <--- YANGI MANTIQ
    if (posts.length === 0) {
      postsDiv.innerHTML = '<p class="text-gray-500 text-center col-span-2">Postlar topilmadi.</p>';
      return;
    }

    postsDiv.innerHTML = posts.map(post => `
      <div class="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition">
        <div>
          <span class="text-xs font-mono bg-violet-50 text-violet-600 px-2 py-0.5 rounded-md font-bold">POST #${post.id}</span>
          <h3 class="text-lg font-bold text-gray-800 mt-2 capitalize">${post.title}</h3>
          <p class="text-gray-600 text-sm mt-1 leading-relaxed first-letter:capitalize">${post.body}</p>
                  <a href="postId.html?id=${post.id}" class="w-full mt-2 bg-gray-50 hover:bg-violet-600 text-gray-700 hover:text-white font-semibold py-2.5 px-4 rounded-xl transition-all duration-200 text-sm shadow-sm active:scale-[0.98]">
        Batafsil ko'rish
        </a>  
        </div>
      </div>
    `).join('');

  })
  .catch(error => {
    detailsDiv.innerHTML = `<p class="text-red-500 text-center">Xatolik: ${error.message}</p>`;
    postsDiv.innerHTML = '';
  });
} else if (detailsDiv) {
  detailsDiv.innerHTML = '<p class="text-red-500 text-center">Foydalanuvchi ID si ko‘rsatilmagan yoki elementlar topilmadi.</p>';
}
