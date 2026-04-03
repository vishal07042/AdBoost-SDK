(function (global) {
  function createNode(tag, attrs, text) {
    var node = document.createElement(tag)
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, attrs[k])
      })
    }
    if (text) node.textContent = text
    return node
  }

  function buildAdMarkup(ad, workerBase, placementId) {
    var wrapper = createNode('div', {
      style:
        'border:1px solid #ddd;padding:10px;background:#fff;font-family:Arial,sans-serif;line-height:1.4;',
    })
    var sponsor = createNode('div', { style: 'font-size:11px;color:#666;margin-bottom:8px;' }, 'Sponsored')
    wrapper.appendChild(sponsor)

    var anchor = createNode('a', {
      href: workerBase + ad.clickUrl,
      target: '_blank',
      rel: 'noopener sponsored',
      style: 'text-decoration:none;color:#111;display:block;',
    })

    if (ad.kind === 'image' && ad.imageUrl) {
      var img = createNode('img', {
        src: ad.imageUrl,
        alt: ad.headline || 'Ad',
        style: 'display:block;width:100%;height:auto;margin-bottom:8px;',
      })
      anchor.appendChild(img)
    }

    var title = createNode(
      'div',
      { style: 'font-size:14px;font-weight:700;margin-bottom:6px;color:#111;' },
      ad.headline || 'Advertisement',
    )
    anchor.appendChild(title)

    if (ad.body) {
      anchor.appendChild(createNode('div', { style: 'font-size:13px;color:#333;' }, ad.body))
    }

    wrapper.appendChild(anchor)

    var beaconSent = false
    if ('IntersectionObserver' in global) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!beaconSent && entry.isIntersecting) {
            beaconSent = true
            fetch(workerBase + '/impression', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ placementId: placementId, creativeId: ad.id }),
            }).catch(function () {})
            observer.disconnect()
          }
        })
      })
      observer.observe(wrapper)
    }

    return wrapper
  }

  function mount(config) {
    if (!config || !config.workerBase) throw new Error('workerBase is required')
    var placementId = config.placementId || 'default'
    var selector = config.selector || null
    var target = selector ? document.querySelector(selector) : document.body
    if (!target) throw new Error('target element not found')

    fetch(config.workerBase + '/ad?placementId=' + encodeURIComponent(placementId))
      .then(function (r) {
        if (!r.ok) throw new Error('Failed to load ad')
        return r.json()
      })
      .then(function (payload) {
        if (!payload || !payload.ad) return
        var host = createNode('div', { 'data-adsdk-placement': placementId })
        target.appendChild(host)
        host.appendChild(buildAdMarkup(payload.ad, config.workerBase, placementId))
      })
      .catch(function (err) {
        if (config.onError) config.onError(err)
      })
  }

  global.AdSdk = { mount: mount }
})(window)
