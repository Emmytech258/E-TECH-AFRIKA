// script.js/profile.js
const profileContainer = document.getElementById('profileContainer');

async function loadProfile() {
  try {
    const res = await fetch('https://randomuser.me/api/');
    const data = await res.json();
    const user = data.results[0];

    profileContainer.innerHTML = `
      <div class="flex items-center space-x-4">
        <img src="${user.picture.large}" class="h-20 w-20 rounded-full" alt="">
        <div>
          <h2 class="text-xl font-semibold">${user.name.first} ${user.name.last}</h2>
          <p class="text-gray-500">${user.email}</p>
        </div>
      </div>
      <div class="mt-4">
        <p><strong>Country:</strong> ${user.location.country}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
      </div>
    `;
  } catch (err) {
    profileContainer.innerHTML = `<p class="text-red-500">Failed to load profile</p>`;
  }
}

if (profileContainer) loadProfile();
