!(() => {
  const KEY = 'fieldnotes.v1', LIKED = 'fieldnotes.liked.v1';
  const $ = s => document.querySelector(s);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const fmt = t => new Date(t).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

  let posts = load(KEY, null) || [{
    id: uid(), author: 'Fieldnotes team', title: 'Welcome to Fieldnotes',
    body: 'This is a small blog where anyone can post, comment and like.\n\nWrite your own post above, then try liking and commenting on this one.',
    created: Date.now(), likes: 1, comments: []
  }];
  let liked = new Set(load(LIKED, []));
  const persist = () => { save(KEY, posts); save(LIKED, [...liked]); };

  function el(tag, props = {}, ...kids) {
    const n = Object.assign(document.createElement(tag), props);
    kids.forEach(k => n.append(k));
    return n;
  }

  function renderComment(c) {
    return el('div', { className: 'comment' },
      el('div', {}, el('b', { textContent: c.author }), el('time', { textContent: fmt(c.created) })),
      el('p', { textContent: c.text }));
  }

  function renderPost(p) {
    const isLiked = liked.has(p.id);
    const like = el('button', { className: 'like ghost', type: 'button', textContent: `${isLiked ? 'Liked' : 'Like'} (${p.likes})` });
    like.setAttribute('aria-pressed', isLiked);
    like.onclick = () => {
      if (liked.has(p.id)) { liked.delete(p.id); p.likes--; } else { liked.add(p.id); p.likes++; }
      persist(); render();
    };
    const del = el('button', { className: 'ghost', type: 'button', textContent: 'Delete post' });
    del.onclick = () => { if (confirm('Delete this post?')) { posts = posts.filter(x => x.id !== p.id); liked.delete(p.id); persist(); render(); } };

    const list = el('div', {}, ...p.comments.map(renderComment));
    const name = el('input', { placeholder: 'Your name', maxLength: 40, required: true, ariaLabel: 'Your name' });
    const text = el('textarea', { placeholder: 'Add a comment', rows: 2, maxLength: 800, required: true, ariaLabel: 'Comment' });
    const form = el('form', { className: 'cform' }, name, text, el('button', { type: 'submit', textContent: 'Post comment' }));
    form.onsubmit = e => {
      e.preventDefault();
      p.comments.push({ id: uid(), author: name.value.trim(), text: text.value.trim(), created: Date.now() });
      persist(); render(p.id);
    };

    return el('article', { className: 'post', id: 'p-' + p.id },
      el('h3', { textContent: p.title }),
      el('div', { className: 'meta', textContent: `${p.author}, ${fmt(p.created)}` }),
      el('div', { className: 'body', textContent: p.body }),
      el('div', { className: 'actions' }, like, del),
      el('section', { className: 'comments' },
        el('h4', { textContent: `Comments (${p.comments.length})`, style: 'margin:0 0 .75rem;font-family:Bitter,serif' }),
        list, form));
  }

  function render(focusId) {
    const feed = $('#feed');
    const open = new Map();
    feed.querySelectorAll('.post').forEach(a => {
      const f = a.querySelector('.cform');
      open.set(a.id, [f.querySelector('input').value, f.querySelector('textarea').value]);
    });
    feed.replaceChildren(...[...posts].sort((a, b) => b.created - a.created).map(renderPost));
    feed.querySelectorAll('.post').forEach(a => {
      const v = open.get(a.id);
      if (v && a.id !== 'p-' + focusId) { const f = a.querySelector('.cform'); f.querySelector('input').value = v[0]; f.querySelector('textarea').value = v[1]; }
    });
    $('#empty').hidden = posts.length > 0;
  }

  $('#post-form').onsubmit = e => {
    e.preventDefault();
    posts.push({ id: uid(), author: $('#p-author').value.trim(), title: $('#p-title').value.trim(),
      body: $('#p-body').value.trim(), created: Date.now(), likes: 0, comments: [] });
    persist(); e.target.reset(); render();
    $('#feed').firstElementChild?.scrollIntoView({ behavior: 'smooth' });
  };

  render();
})();