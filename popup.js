const defaultProxy = {
  id: 'default',
  name: 'Default',
  host: '192.168.1.80',
  port: 5990
};

document.addEventListener('DOMContentLoaded', () => {
  const proxyListEl = document.getElementById('proxyList');
  const addBtn = document.getElementById('addBtn');
  const newNameInput = document.getElementById('newName');
  const newAddressInput = document.getElementById('newAddress');
  const proxyToggle = document.getElementById('proxyToggle');

  let proxies = [];
  let currentProxyId = 'default';

  // 加载数据
  chrome.storage.local.get(['proxyList', 'currentProxyId', 'proxyEnabled'], (result) => {
    proxies = result.proxyList || [defaultProxy];
    currentProxyId = result.currentProxyId || 'default';
    
    // 如果未设置，默认为 true
    const enabled = result.proxyEnabled !== false;
    proxyToggle.checked = enabled;
    
    renderList();
    updateUIState(enabled);
  });

  proxyToggle.addEventListener('change', () => {
    const enabled = proxyToggle.checked;
    chrome.storage.local.set({ proxyEnabled: enabled });
    updateUIState(enabled);
  });

  function updateUIState(enabled) {
    if (enabled) {
      proxyListEl.style.opacity = '1';
      proxyListEl.style.pointerEvents = 'auto';
      addBtn.disabled = false;
      newNameInput.disabled = false;
      newAddressInput.disabled = false;
    } else {
      proxyListEl.style.opacity = '0.5';
      proxyListEl.style.pointerEvents = 'none';
      addBtn.disabled = true;
      newNameInput.disabled = true;
      newAddressInput.disabled = true;
    }
  }

  function renderList() {
    proxyListEl.innerHTML = '';
    proxies.forEach(proxy => {
      const li = document.createElement('li');
      li.className = `proxy-item ${proxy.id === currentProxyId ? 'selected' : ''} ${proxy.id === 'default' ? 'default' : ''}`;
      li.dataset.id = proxy.id;
      
      li.innerHTML = `
        <div class="radio-check"></div>
        <div class="proxy-info">
            <div class="proxy-name">${proxy.name}</div>
            <div class="proxy-detail">${proxy.host}:${proxy.port}</div>
        </div>
        <button class="delete-btn" title="Delete">&times;</button>
      `;

      // 点击选择
      li.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) return;
        selectProxy(proxy.id);
      });

      // Click delete
      const deleteBtn = li.querySelector('.delete-btn');
      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteProxy(proxy.id);
      });

      proxyListEl.appendChild(li);
    });
  }

  function selectProxy(id) {
    if (currentProxyId === id) return;
    currentProxyId = id;
    chrome.storage.local.set({ currentProxyId });
    renderList();
  }

  function deleteProxy(id) {
    if (!confirm('Are you sure you want to delete this proxy?')) return;

    proxies = proxies.filter(p => p.id !== id);
    
    // 如果删除了选中的代理，且还有其他代理，选中第一个；否则恢复为默认（如果默认也被删了，需要处理）
    if (currentProxyId === id) {
        if (proxies.length > 0) {
             currentProxyId = proxies[0].id;
        } else {
             // 如果删光了，可能需要重新生成一个默认的或者保持为空（根据需求，这里我们暂时重新生成默认的）
             proxies = [defaultProxy];
             currentProxyId = defaultProxy.id;
        }
    }

    chrome.storage.local.set({ proxyList: proxies, currentProxyId }, () => {
        renderList();
    });
  }

  addBtn.addEventListener('click', () => {
    const name = newNameInput.value.trim();
    const address = newAddressInput.value.trim();

    if (!name) {
        alert('请输入名称');
        return;
    }
    if (!address) {
        alert('请输入地址');
        return;
    }

    const parts = address.split(':');
    if (parts.length !== 2) {
        alert('格式无效。请使用 主机:端口');
        return;
    }

    const host = parts[0];
    const port = parseInt(parts[1], 10);

    if (isNaN(port)) {
        alert('端口必须是数字');
        return;
    }

    const newProxy = {
        id: 'custom_' + Date.now(),
        name,
        host,
        port
    };

    proxies.push(newProxy);
    
    // Clear inputs
    newNameInput.value = '';
    newAddressInput.value = '';

    chrome.storage.local.set({ proxyList: proxies }, () => {
        renderList();
    });
  });
});
