// JSONPlaceholder-dan keladigan ma'lumotlar strukturasi (Interface)
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

// API-dan foydalanuvchilar massivini olib keluvchi asinxron funksiya
export const fetchUsers = async (): Promise<User[]> => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error("Ma'lumotlarni yuklashda xatolik yuz berdi");
    }
    const data: User[] = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
};
