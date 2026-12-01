'use strict';

const Data = (() => {
  const values = new Map();
  const pending = new Map();

  // Classic scripts can load by relative path from both file:// and HTTP.
  window.registerData = (name, value) => values.set(name, value);

  function load(name) {
    if (values.has(name)) return Promise.resolve(values.get(name));
    if (pending.has(name)) return pending.get(name);

    const script = document.createElement('script');
    script.src = 'data/' + name + '.js';
    const result = new Promise((resolve, reject) => {
      script.onload = () => {
        if (values.has(name)) resolve(values.get(name));
        else reject(new Error('資料未註冊：' + name));
      };
      script.onerror = () => reject(new Error('無法讀取：' + name));
    }).finally(() => {
      pending.delete(name);
      script.remove();
    });
    pending.set(name, result);
    document.head.append(script);
    return result;
  }

  async function record(id, type = 'nodes') {
    const index = await load('catalog');
    if (!Object.hasOwn(index, id)) throw new Error('找不到節點：' + id);
    return (await load(type + '/' + index[id].group))[id];
  }

  return { load, node: id => record(id), evidence: id => record(id, 'evidence') };
})();
