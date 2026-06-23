import { fetchUsers, type User } from './user.ts';
import './style.css';

// HTML elementini ushlab olamiz
const appDiv = document.querySelector<HTMLDivElement>('#app');

// Ismdan bosh harflarni olish funksiyasi (Avatar uchun)
const getInitials = (name: string): string => {
  return name.split(' ').map(word => word).join('').toUpperCase().slice(0, 2);
};

// Saytga kartochkalarni chizish funksiyasi
const renderUsers = (users: User[]) => {
  if (!appDiv) return;

  // Agar massiv bo'sh bo'lsa xabar chiqaradi
  if (users.length === 0) {
    appDiv.innerHTML = `<p class="text-red-500 text-center font-bold">Hech qanday ma'lumot topilmadi.</p>`;
    return;
  }

  // DIQQAT: Mana shu yerda har bir qatorda 4 tadan chiqaradigan Grid klasslari yozildi
  appDiv.className = "min-h-screen bg-gray-100 p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-start justify-items-center";

  // Har bir user uchun HTML shablon yaratish
  const htmlContent = users.map((user) => `
    <div class="max-w-sm w-full bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 border border-gray-100 p-6 flex flex-col justify-between gap-4 transition-all duration-300 transform">
        
        <!-- Profil sarlavhasi (Dinamik Avatar va Ism) -->
        <div class="flex items-center gap-4 border-b border-gray-100 pb-4">
            <div class="w-12 h-12 rounded-full bg-gradient-to-tr from-violet-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-indigo-100">
                ${getInitials(user.name)}
            </div>
            <div>
                <h3 class="text-xl font-bold text-gray-800 tracking-wide">${user.name}</h3>
                <span class="text-xs font-semibold bg-violet-50 text-violet-600 px-2.5 py-1 rounded-full">@${user.username}</span>
            </div>
        </div>

        <!-- Ma'lumotlar qismi (Dinamik ma'lumotlar) -->
        <div class="flex flex-col gap-3 text-sm">
            
            <!-- Email -->
            <div class="flex items-center gap-3 text-gray-600 group">
                <div class="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-violet-50 group-hover:text-violet-600 transition-colors">
                    📧
                </div>
                <span class="text-gray-700 font-medium truncate" title="${user.email}">${user.email}</span>
            </div>

            <!-- City (Shahar) -->
            <div class="flex items-center gap-3 text-gray-600 group">
                <div class="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-violet-50 group-hover:text-violet-600 transition-colors">
                    📍
                </div>
                <span class="text-gray-700 font-medium">${user.address.city}</span>
            </div>

            <!-- Zipcode -->
            <div class="flex items-center gap-3 text-gray-600 group">
                <div class="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-violet-50 group-hover:text-violet-600 transition-colors">
                    📮
                </div>
                <span class="text-gray-500 text-xs mr-1 bg-gray-100 px-1.5 py-0.5 rounded font-mono">ZIP</span>
                <span class="text-gray-700 font-medium font-mono">${user.address.zipcode}</span>
            </div>

        </div>

        <!-- Profilga o'tish tugmasi -->
  
        <a href="userid.html?id=${user.id}" class="w-full mt-2 bg-gray-50 hover:bg-violet-600 text-gray-700 hover:text-white font-semibold py-2.5 px-4 rounded-xl transition-all duration-200 text-sm shadow-sm active:scale-[0.98]">
        Batafsil ko'rish
        </a>    

    </div>
  `).join('');

  appDiv.innerHTML = htmlContent;
};

// Dasturni ishga tushirish (Yuklanmoqda holatini ko'rsatish)
if (appDiv) {
  appDiv.innerHTML = `<p class="text-gray-500 text-center font-medium animate-pulse text-xl">Foydalanuvchilar yuklanmoqda...</p>`;
}

// Ma'lumotlarni olib kelib render qilish
fetchUsers().then((data) => {
  renderUsers(data);
});
