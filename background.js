const defaultProxy = {
  id: "default",
  name: "默认代理",
  host: "127.0.0.1",
  port: 7890,
};


const getPacScript = (host, port) => `
function FindProxyForURL(url, host) {
  if (isPlainHostName(host) || host === "localhost" || host === "127.0.0.1") return "DIRECT";
  if (shExpMatch(host, "chatgpt.com") || shExpMatch(host, "*.chatgpt.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ghcr.io") || shExpMatch(host, "*.ghcr.io")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "googleapis.cn") || shExpMatch(host, "*.googleapis.cn")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "*googleapis.cn*")) return "PROXY ${host}:${port}";
  if (host === "ocsp.apple.com") return "PROXY ${host}:${port}";
  if (shExpMatch(host, "digicert.com") || shExpMatch(host, "*.digicert.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "entrust.net") || shExpMatch(host, "*.entrust.net")) return "PROXY ${host}:${port}";
  if (host === "ocsp.verisign.net") return "PROXY ${host}:${port}";
  if (shExpMatch(host, "apps.apple.com") || shExpMatch(host, "*.apps.apple.com")) return "PROXY ${host}:${port}";
  if (host === "itunes.apple.com") return "PROXY ${host}:${port}";
  if (shExpMatch(host, "blobstore.apple.com") || shExpMatch(host, "*.blobstore.apple.com")) return "PROXY ${host}:${port}";
  if (host === "e.crashlytics.com") return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "linkedin.com") || shExpMatch(host, "*.linkedin.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "*amazon*")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "*google*")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "*gmail*")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "*youtube*")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "*facebook*")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "fb.me") || shExpMatch(host, "*.fb.me")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "fbcdn.net") || shExpMatch(host, "*.fbcdn.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "*twitter*")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "*instagram*")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "*dropbox*")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "twimg.com") || shExpMatch(host, "*.twimg.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "*blogspot*")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "youtu.be") || shExpMatch(host, "*.youtu.be")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "*whatsapp*")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "*admarvel*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*admaster*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*adsage*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*adsmogo*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*adsrvmedia*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*adwords*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*adservice*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*domob*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*duomeng*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*dwtrack*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*guanggao*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*lianmeng*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "mmstat.com") || shExpMatch(host, "*.mmstat.com")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*omgmta*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*openx*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*partnerad*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*pingfore*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*supersonicads*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*uedas*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*umeng*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*usage*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*wlmonitor*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "*zjtoolbar*")) return "PROXY 127.0.0.1:65535";
  if (shExpMatch(host, "9to5mac.com") || shExpMatch(host, "*.9to5mac.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "abpchina.org") || shExpMatch(host, "*.abpchina.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "adblockplus.org") || shExpMatch(host, "*.adblockplus.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "adobe.com") || shExpMatch(host, "*.adobe.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "alfredapp.com") || shExpMatch(host, "*.alfredapp.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "amplitude.com") || shExpMatch(host, "*.amplitude.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ampproject.org") || shExpMatch(host, "*.ampproject.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "android.com") || shExpMatch(host, "*.android.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "angularjs.org") || shExpMatch(host, "*.angularjs.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "aolcdn.com") || shExpMatch(host, "*.aolcdn.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "apkpure.com") || shExpMatch(host, "*.apkpure.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "appledaily.com") || shExpMatch(host, "*.appledaily.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "appshopper.com") || shExpMatch(host, "*.appshopper.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "appspot.com") || shExpMatch(host, "*.appspot.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "arcgis.com") || shExpMatch(host, "*.arcgis.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "archive.org") || shExpMatch(host, "*.archive.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "armorgames.com") || shExpMatch(host, "*.armorgames.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "aspnetcdn.com") || shExpMatch(host, "*.aspnetcdn.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "att.com") || shExpMatch(host, "*.att.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "awsstatic.com") || shExpMatch(host, "*.awsstatic.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "azureedge.net") || shExpMatch(host, "*.azureedge.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "azurewebsites.net") || shExpMatch(host, "*.azurewebsites.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "bing.com") || shExpMatch(host, "*.bing.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "bintray.com") || shExpMatch(host, "*.bintray.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "bit.com") || shExpMatch(host, "*.bit.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "bit.ly") || shExpMatch(host, "*.bit.ly")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "bitbucket.org") || shExpMatch(host, "*.bitbucket.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "bjango.com") || shExpMatch(host, "*.bjango.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "bkrtx.com") || shExpMatch(host, "*.bkrtx.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "blog.com") || shExpMatch(host, "*.blog.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "blogcdn.com") || shExpMatch(host, "*.blogcdn.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "blogger.com") || shExpMatch(host, "*.blogger.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "blogsmithmedia.com") || shExpMatch(host, "*.blogsmithmedia.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "blogspot.com") || shExpMatch(host, "*.blogspot.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "blogspot.hk") || shExpMatch(host, "*.blogspot.hk")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "bloomberg.com") || shExpMatch(host, "*.bloomberg.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "box.com") || shExpMatch(host, "*.box.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "box.net") || shExpMatch(host, "*.box.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "cachefly.net") || shExpMatch(host, "*.cachefly.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "chromium.org") || shExpMatch(host, "*.chromium.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "cl.ly") || shExpMatch(host, "*.cl.ly")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "cloudflare.com") || shExpMatch(host, "*.cloudflare.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "cloudfront.net") || shExpMatch(host, "*.cloudfront.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "cloudmagic.com") || shExpMatch(host, "*.cloudmagic.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "cmail19.com") || shExpMatch(host, "*.cmail19.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "cnet.com") || shExpMatch(host, "*.cnet.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "cocoapods.org") || shExpMatch(host, "*.cocoapods.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "comodoca.com") || shExpMatch(host, "*.comodoca.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "crashlytics.com") || shExpMatch(host, "*.crashlytics.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "culturedcode.com") || shExpMatch(host, "*.culturedcode.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "d.pr") || shExpMatch(host, "*.d.pr")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "danilo.to") || shExpMatch(host, "*.danilo.to")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "dayone.me") || shExpMatch(host, "*.dayone.me")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "db.tt") || shExpMatch(host, "*.db.tt")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "deskconnect.com") || shExpMatch(host, "*.deskconnect.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "disq.us") || shExpMatch(host, "*.disq.us")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "disqus.com") || shExpMatch(host, "*.disqus.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "disquscdn.com") || shExpMatch(host, "*.disquscdn.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "dnsimple.com") || shExpMatch(host, "*.dnsimple.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "docker.com") || shExpMatch(host, "*.docker.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "dribbble.com") || shExpMatch(host, "*.dribbble.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "droplr.com") || shExpMatch(host, "*.droplr.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "duckduckgo.com") || shExpMatch(host, "*.duckduckgo.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "dueapp.com") || shExpMatch(host, "*.dueapp.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "dytt8.net") || shExpMatch(host, "*.dytt8.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "edgecastcdn.net") || shExpMatch(host, "*.edgecastcdn.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "edgekey.net") || shExpMatch(host, "*.edgekey.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "edgesuite.net") || shExpMatch(host, "*.edgesuite.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "engadget.com") || shExpMatch(host, "*.engadget.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "entrust.net") || shExpMatch(host, "*.entrust.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "eurekavpt.com") || shExpMatch(host, "*.eurekavpt.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "evernote.com") || shExpMatch(host, "*.evernote.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "fabric.io") || shExpMatch(host, "*.fabric.io")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "fast.com") || shExpMatch(host, "*.fast.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "fastly.net") || shExpMatch(host, "*.fastly.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "fc2.com") || shExpMatch(host, "*.fc2.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "feedburner.com") || shExpMatch(host, "*.feedburner.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "feedly.com") || shExpMatch(host, "*.feedly.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "feedsportal.com") || shExpMatch(host, "*.feedsportal.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "fiftythree.com") || shExpMatch(host, "*.fiftythree.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "firebaseio.com") || shExpMatch(host, "*.firebaseio.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "flexibits.com") || shExpMatch(host, "*.flexibits.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "flickr.com") || shExpMatch(host, "*.flickr.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "flipboard.com") || shExpMatch(host, "*.flipboard.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "g.co") || shExpMatch(host, "*.g.co")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "gabia.net") || shExpMatch(host, "*.gabia.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "geni.us") || shExpMatch(host, "*.geni.us")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "gfx.ms") || shExpMatch(host, "*.gfx.ms")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ggpht.com") || shExpMatch(host, "*.ggpht.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ghostnoteapp.com") || shExpMatch(host, "*.ghostnoteapp.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "git.io") || shExpMatch(host, "*.git.io")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "*github*")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "globalsign.com") || shExpMatch(host, "*.globalsign.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "gmodules.com") || shExpMatch(host, "*.gmodules.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "godaddy.com") || shExpMatch(host, "*.godaddy.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "golang.org") || shExpMatch(host, "*.golang.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "gongm.in") || shExpMatch(host, "*.gongm.in")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "goo.gl") || shExpMatch(host, "*.goo.gl")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "goodreaders.com") || shExpMatch(host, "*.goodreaders.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "goodreads.com") || shExpMatch(host, "*.goodreads.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "gravatar.com") || shExpMatch(host, "*.gravatar.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "gstatic.com") || shExpMatch(host, "*.gstatic.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "gvt0.com") || shExpMatch(host, "*.gvt0.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "hockeyapp.net") || shExpMatch(host, "*.hockeyapp.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "hotmail.com") || shExpMatch(host, "*.hotmail.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "icons8.com") || shExpMatch(host, "*.icons8.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ifixit.com") || shExpMatch(host, "*.ifixit.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ift.tt") || shExpMatch(host, "*.ift.tt")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ifttt.com") || shExpMatch(host, "*.ifttt.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "iherb.com") || shExpMatch(host, "*.iherb.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "imageshack.us") || shExpMatch(host, "*.imageshack.us")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "img.ly") || shExpMatch(host, "*.img.ly")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "imgur.com") || shExpMatch(host, "*.imgur.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "imore.com") || shExpMatch(host, "*.imore.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "instapaper.com") || shExpMatch(host, "*.instapaper.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ipn.li") || shExpMatch(host, "*.ipn.li")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "is.gd") || shExpMatch(host, "*.is.gd")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "issuu.com") || shExpMatch(host, "*.issuu.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "itgonglun.com") || shExpMatch(host, "*.itgonglun.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "itun.es") || shExpMatch(host, "*.itun.es")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ixquick.com") || shExpMatch(host, "*.ixquick.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "j.mp") || shExpMatch(host, "*.j.mp")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "js.revsci.net") || shExpMatch(host, "*.js.revsci.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "jshint.com") || shExpMatch(host, "*.jshint.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "jtvnw.net") || shExpMatch(host, "*.jtvnw.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "justgetflux.com") || shExpMatch(host, "*.justgetflux.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "kat.cr") || shExpMatch(host, "*.kat.cr")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "klip.me") || shExpMatch(host, "*.klip.me")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "libsyn.com") || shExpMatch(host, "*.libsyn.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "linode.com") || shExpMatch(host, "*.linode.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "lithium.com") || shExpMatch(host, "*.lithium.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "littlehj.com") || shExpMatch(host, "*.littlehj.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "live.com") || shExpMatch(host, "*.live.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "live.net") || shExpMatch(host, "*.live.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "livefilestore.com") || shExpMatch(host, "*.livefilestore.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "llnwd.net") || shExpMatch(host, "*.llnwd.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "macid.co") || shExpMatch(host, "*.macid.co")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "macromedia.com") || shExpMatch(host, "*.macromedia.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "macrumors.com") || shExpMatch(host, "*.macrumors.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "mashable.com") || shExpMatch(host, "*.mashable.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "mathjax.org") || shExpMatch(host, "*.mathjax.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "medium.com") || shExpMatch(host, "*.medium.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "mega.co.nz") || shExpMatch(host, "*.mega.co.nz")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "mega.nz") || shExpMatch(host, "*.mega.nz")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "megaupload.com") || shExpMatch(host, "*.megaupload.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "microsofttranslator.com") || shExpMatch(host, "*.microsofttranslator.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "mindnode.com") || shExpMatch(host, "*.mindnode.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "mobile01.com") || shExpMatch(host, "*.mobile01.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "modmyi.com") || shExpMatch(host, "*.modmyi.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "msedge.net") || shExpMatch(host, "*.msedge.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "myfontastic.com") || shExpMatch(host, "*.myfontastic.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "name.com") || shExpMatch(host, "*.name.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "nextmedia.com") || shExpMatch(host, "*.nextmedia.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "nsstatic.net") || shExpMatch(host, "*.nsstatic.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "nssurge.com") || shExpMatch(host, "*.nssurge.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "nyt.com") || shExpMatch(host, "*.nyt.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "nytimes.com") || shExpMatch(host, "*.nytimes.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "omnigroup.com") || shExpMatch(host, "*.omnigroup.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "onedrive.com") || shExpMatch(host, "*.onedrive.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "onenote.com") || shExpMatch(host, "*.onenote.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ooyala.com") || shExpMatch(host, "*.ooyala.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "openvpn.net") || shExpMatch(host, "*.openvpn.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "openwrt.org") || shExpMatch(host, "*.openwrt.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "orkut.com") || shExpMatch(host, "*.orkut.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "osxdaily.com") || shExpMatch(host, "*.osxdaily.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "outlook.com") || shExpMatch(host, "*.outlook.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ow.ly") || shExpMatch(host, "*.ow.ly")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "paddleapi.com") || shExpMatch(host, "*.paddleapi.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "parallels.com") || shExpMatch(host, "*.parallels.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "parse.com") || shExpMatch(host, "*.parse.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "pdfexpert.com") || shExpMatch(host, "*.pdfexpert.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "periscope.tv") || shExpMatch(host, "*.periscope.tv")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "pinboard.in") || shExpMatch(host, "*.pinboard.in")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "pinterest.com") || shExpMatch(host, "*.pinterest.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "pixelmator.com") || shExpMatch(host, "*.pixelmator.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "pixiv.net") || shExpMatch(host, "*.pixiv.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "playpcesor.com") || shExpMatch(host, "*.playpcesor.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "playstation.com") || shExpMatch(host, "*.playstation.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "playstation.com.hk") || shExpMatch(host, "*.playstation.com.hk")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "playstation.net") || shExpMatch(host, "*.playstation.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "playstationnetwork.com") || shExpMatch(host, "*.playstationnetwork.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "pushwoosh.com") || shExpMatch(host, "*.pushwoosh.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "rime.im") || shExpMatch(host, "*.rime.im")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "servebom.com") || shExpMatch(host, "*.servebom.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "sfx.ms") || shExpMatch(host, "*.sfx.ms")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "shadowsocks.org") || shExpMatch(host, "*.shadowsocks.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "sharethis.com") || shExpMatch(host, "*.sharethis.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "shazam.com") || shExpMatch(host, "*.shazam.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "skype.com") || shExpMatch(host, "*.skype.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "smartdnsProxy.com") || shExpMatch(host, "*.smartdnsProxy.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "smartmailcloud.com") || shExpMatch(host, "*.smartmailcloud.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "sndcdn.com") || shExpMatch(host, "*.sndcdn.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "sony.com") || shExpMatch(host, "*.sony.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "soundcloud.com") || shExpMatch(host, "*.soundcloud.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "sourceforge.net") || shExpMatch(host, "*.sourceforge.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "spotify.com") || shExpMatch(host, "*.spotify.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "squarespace.com") || shExpMatch(host, "*.squarespace.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "sstatic.net") || shExpMatch(host, "*.sstatic.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "st.luluku.pw") || shExpMatch(host, "*.st.luluku.pw")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "stackoverflow.com") || shExpMatch(host, "*.stackoverflow.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "startpage.com") || shExpMatch(host, "*.startpage.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "staticflickr.com") || shExpMatch(host, "*.staticflickr.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "steamcommunity.com") || shExpMatch(host, "*.steamcommunity.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "symauth.com") || shExpMatch(host, "*.symauth.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "symcb.com") || shExpMatch(host, "*.symcb.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "symcd.com") || shExpMatch(host, "*.symcd.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "tapbots.com") || shExpMatch(host, "*.tapbots.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "tapbots.net") || shExpMatch(host, "*.tapbots.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "tdesktop.com") || shExpMatch(host, "*.tdesktop.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "techcrunch.com") || shExpMatch(host, "*.techcrunch.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "techsmith.com") || shExpMatch(host, "*.techsmith.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "thepiratebay.org") || shExpMatch(host, "*.thepiratebay.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "theverge.com") || shExpMatch(host, "*.theverge.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "time.com") || shExpMatch(host, "*.time.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "timeinc.net") || shExpMatch(host, "*.timeinc.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "tiny.cc") || shExpMatch(host, "*.tiny.cc")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "tinypic.com") || shExpMatch(host, "*.tinypic.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "tmblr.co") || shExpMatch(host, "*.tmblr.co")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "todoist.com") || shExpMatch(host, "*.todoist.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "trello.com") || shExpMatch(host, "*.trello.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "trustasiassl.com") || shExpMatch(host, "*.trustasiassl.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "tumblr.co") || shExpMatch(host, "*.tumblr.co")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "tumblr.com") || shExpMatch(host, "*.tumblr.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "tweetdeck.com") || shExpMatch(host, "*.tweetdeck.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "tweetmarker.net") || shExpMatch(host, "*.tweetmarker.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "twitch.tv") || shExpMatch(host, "*.twitch.tv")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "txmblr.com") || shExpMatch(host, "*.txmblr.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "typekit.net") || shExpMatch(host, "*.typekit.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ubertags.com") || shExpMatch(host, "*.ubertags.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ublock.org") || shExpMatch(host, "*.ublock.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ubnt.com") || shExpMatch(host, "*.ubnt.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ulyssesapp.com") || shExpMatch(host, "*.ulyssesapp.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "urchin.com") || shExpMatch(host, "*.urchin.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "usertrust.com") || shExpMatch(host, "*.usertrust.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "v.gd") || shExpMatch(host, "*.v.gd")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "v2ex.com") || shExpMatch(host, "*.v2ex.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "vimeo.com") || shExpMatch(host, "*.vimeo.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "vimeocdn.com") || shExpMatch(host, "*.vimeocdn.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "vine.co") || shExpMatch(host, "*.vine.co")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "vivaldi.com") || shExpMatch(host, "*.vivaldi.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "vox-cdn.com") || shExpMatch(host, "*.vox-cdn.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "vsco.co") || shExpMatch(host, "*.vsco.co")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "vultr.com") || shExpMatch(host, "*.vultr.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "w.org") || shExpMatch(host, "*.w.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "w3schools.com") || shExpMatch(host, "*.w3schools.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "webtype.com") || shExpMatch(host, "*.webtype.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "wikiwand.com") || shExpMatch(host, "*.wikiwand.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "wikileaks.org") || shExpMatch(host, "*.wikileaks.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "wikimedia.org") || shExpMatch(host, "*.wikimedia.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "wikipedia.com") || shExpMatch(host, "*.wikipedia.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "wikipedia.org") || shExpMatch(host, "*.wikipedia.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "windows.com") || shExpMatch(host, "*.windows.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "windows.net") || shExpMatch(host, "*.windows.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "wire.com") || shExpMatch(host, "*.wire.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "wordpress.com") || shExpMatch(host, "*.wordpress.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "workflowy.com") || shExpMatch(host, "*.workflowy.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "wp.com") || shExpMatch(host, "*.wp.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "wsj.com") || shExpMatch(host, "*.wsj.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "wsj.net") || shExpMatch(host, "*.wsj.net")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "xda-developers.com") || shExpMatch(host, "*.xda-developers.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "xeeno.com") || shExpMatch(host, "*.xeeno.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "xiti.com") || shExpMatch(host, "*.xiti.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "yahoo.com") || shExpMatch(host, "*.yahoo.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "yimg.com") || shExpMatch(host, "*.yimg.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ying.com") || shExpMatch(host, "*.ying.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "yoyo.org") || shExpMatch(host, "*.yoyo.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "ytimg.com") || shExpMatch(host, "*.ytimg.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "telegra.ph") || shExpMatch(host, "*.telegra.ph")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "telegram.org") || shExpMatch(host, "*.telegram.org")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "photoroom.com") || shExpMatch(host, "*.photoroom.com")) return "PROXY ${host}:${port}";
  if (shExpMatch(host, "local") || shExpMatch(host, "*.local")) return "DIRECT";
return "PROXY ${host}:${port}";
}
`;

const setProxy = async () => {
  const result = await chrome.storage.local.get([
    "proxyList",
    "currentProxyId",
    "proxyHost",
    "proxyPort",
    "proxyEnabled",
  ]);

  // Check if proxy is globally enabled (default to true)
  if (result.proxyEnabled === false) {
    chrome.proxy.settings.set({
      value: { mode: "system" },
      scope: "regular",
    });
    console.log("Proxy disabled (system mode)");
    return;
  }

  let proxyList = result.proxyList;
  let currentProxyId = result.currentProxyId;

  // Migration or Initialization
  if (!proxyList || proxyList.length === 0) {
    proxyList = [defaultProxy];

    // If user had previous custom settings, try to migrate them?
    // Or simpler: just use default.
    // But wait, if user JUST set a custom proxy in the previous version, we should probably respect it if possible.
    // However, the previous version used 'proxyHost' and 'proxyPort'.
    if (
      result.proxyHost &&
      (result.proxyHost !== defaultProxy.host ||
        result.proxyPort !== defaultProxy.port)
    ) {
      // Create a custom entry for the old setting
      const oldCustom = {
        id: "migrated_" + Date.now(),
        name: "Old Custom",
        host: result.proxyHost,
        port: result.proxyPort,
      };
      proxyList.push(oldCustom);
      currentProxyId = oldCustom.id;
    } else {
      currentProxyId = defaultProxy.id;
    }

    // Save the new structure
    await chrome.storage.local.set({ proxyList, currentProxyId });
  }

  // Find current proxy
  let currentProxy = proxyList.find((p) => p.id === currentProxyId);
  if (!currentProxy) {
    currentProxy = proxyList[0];
    await chrome.storage.local.set({ currentProxyId: currentProxy.id });
  }

  const pacScript = getPacScript(currentProxy.host, currentProxy.port);

  let proxyConfig;
  // Firefox 不支持 pac_script，需要使用 autoConfigUrl
  if (navigator.userAgent.includes("Firefox")) {
    proxyConfig = {
      proxyType: "autoConfig",
      autoConfigUrl:
        "data:application/x-ns-proxy-autoconfig;charset=utf-8," +
        encodeURIComponent(pacScript),
    };
  } else {
    proxyConfig = {
      mode: "pac_script",
      pacScript: {
        data: pacScript,
      },
    };
  }

  chrome.proxy.settings.set({
    value: proxyConfig,
    scope: "regular",
  });

  console.log(
    `Proxy set to ${currentProxy.name} (${currentProxy.host}:${currentProxy.port})`
  );
};

chrome.runtime.onInstalled.addListener(setProxy);
chrome.runtime.onStartup.addListener(setProxy);

chrome.storage.onChanged.addListener((changes, namespace) => {
  if (
    namespace === "local" &&
    (changes.currentProxyId || changes.proxyList || changes.proxyEnabled)
  ) {
    setProxy();
  }
});
