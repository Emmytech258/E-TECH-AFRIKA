// script.js/courses.js
const coursesContainer = document.getElementById('coursesContainer');

async function loadCourses() {
  try {
    const res = await fetch('https://fakestoreapi.com/products?limit=15');
    const courses = await res.json();

    coursesContainer.innerHTML = courses.map(course => `
      <div class="bg-white p-6 rounded-xl shadow">
        <img src="${course.image}" alt="${course.title}" class="h-40 w-full object-contain mb-4">
        <h2 class="text-lg font-semibold">${course.title.slice(0, 40)}...</h2>
        <p class="text-gray-500 mt-1">${course.description.slice(0, 60)}...</p>
        <button class="mt-4 w-full bg-blue-800 text-white py-2 rounded hover:bg-blue-700">Enroll</button>
      </div>
    `).join('');
  } catch (err) {
    coursesContainer.innerHTML = `<p class="text-red-500">Failed to load courses</p>`;
  }
}

if (coursesContainer) loadCourses();
