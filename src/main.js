import './style.css';
import { getPopular, searchMovies, getMovieDetail, IMG } from './api.js';

const app = document.getElementById('app');
const form = document.getElementById('search-form');
const input = document.getElementById('q');

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const year = (date) => (date ? date.slice(0, 4) : 'Tahun tidak diketahui');
const rating = (n) => (n ? n.toFixed(1) : '–');

/* ---------- Tampilan ---------- */

function loading() {
  app.innerHTML = '<p class="status">Memuat data…</p>';
}

function showError(err) {
  app.innerHTML = `
    <div class="status error">
      <p><strong>Data tidak bisa dimuat.</strong></p>
      <p>${esc(err.message)}</p>
      <p>Periksa koneksi internet Anda, lalu <a href="#/" onclick="location.reload()">muat ulang halaman</a>.</p>
    </div>`;
}

function movieCard(m) {
  const poster = IMG.poster(m.poster_path);
  return `
    <li>
      <a class="card" href="#/movie/${m.id}">
        ${
          poster
            ? `<img src="${poster}" alt="Poster ${esc(m.title)}" loading="lazy" />`
            : `<div class="no-poster">Tanpa poster</div>`
        }
        <div class="card-info">
          <h3>${esc(m.title)}</h3>
          <p>${year(m.release_date)} • ★ ${rating(m.vote_average)}</p>
        </div>
      </a>
    </li>`;
}

function renderList(title, movies, emptyText) {
  if (!movies.length) {
    app.innerHTML = `<section class="page"><h1>${title}</h1><p class="status">${emptyText}</p></section>`;
    return;
  }
  app.innerHTML = `
    <section class="page">
      <h1>${title}</h1>
      <ul class="grid">${movies.map(movieCard).join('')}</ul>
    </section>`;
}

function renderDetail(m) {
  const backdrop = IMG.backdrop(m.backdrop_path);
  const poster = IMG.poster(m.poster_path);
  const genres = (m.genres || []).map((g) => `<li>${esc(g.name)}</li>`).join('');
  app.innerHTML = `
    <article class="detail">
      ${backdrop ? `<div class="backdrop" style="background-image:url('${backdrop}')"></div>` : ''}
      <div class="detail-body">
        <a class="back" href="javascript:history.back()">‹ Kembali</a>
        <div class="detail-layout">
          ${
            poster
              ? `<img class="detail-poster" src="${poster}" alt="Poster ${esc(m.title)}" />`
              : `<div class="no-poster detail-poster">Tanpa poster</div>`
          }
          <div class="detail-text">
            <h1>${esc(m.title)}</h1>
            ${m.tagline ? `<p class="tagline">${esc(m.tagline)}</p>` : ''}
            <dl class="facts">
              <div><dt>Rilis</dt><dd>${esc(m.release_date || '–')}</dd></div>
              <div><dt>Durasi</dt><dd>${m.runtime ? m.runtime + ' menit' : '–'}</dd></div>
              <div><dt>Rating</dt><dd>★ ${rating(m.vote_average)} (${m.vote_count} suara)</dd></div>
            </dl>
            <ul class="genres">${genres}</ul>
            <h2>Sinopsis</h2>
            <p>${esc(m.overview) || 'Sinopsis belum tersedia dalam bahasa Indonesia.'}</p>
          </div>
        </div>
      </div>
    </article>`;
}

/* ---------- Router berbasis hash ---------- */

async function route() {
  const hash = location.hash || '#/';
  window.scrollTo(0, 0);
  loading();

  try {
    if (hash.startsWith('#/movie/')) {
      const id = hash.split('/')[2];
      document.title = 'Detail film — Layar Malam';
      const movie = await getMovieDetail(id);
      document.title = `${movie.title} — Layar Malam`;
      renderDetail(movie);
    } else if (hash.startsWith('#/search/')) {
      const query = decodeURIComponent(hash.slice('#/search/'.length));
      input.value = query;
      document.title = `Cari "${query}" — Layar Malam`;
      const data = await searchMovies(query);
      renderList(
        `Hasil pencarian "${esc(query)}"`,
        data.results,
        `Tidak ada film dengan judul "${esc(query)}". Coba kata kunci lain.`
      );
    } else {
      input.value = '';
      document.title = 'Layar Malam — Katalog Film';
      const data = await getPopular();
      renderList('Film populer saat ini', data.results, 'Daftar film belum tersedia.');
    }
  } catch (err) {
    showError(err);
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = input.value.trim();
  location.hash = q ? `#/search/${encodeURIComponent(q)}` : '#/';
});

window.addEventListener('hashchange', route);
route();
