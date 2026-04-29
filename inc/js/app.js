$( document ).ready(function() {
    let ua = navigator.userAgent.toLowerCase();

    if(ua.indexOf("edge") > -1){
        $("html").addClass("edge")
    }

    function detectPlatform() {
        const platform = navigator.platform.toLowerCase();
        const userAgent = navigator.userAgent.toLowerCase();
        
        if (platform.indexOf('mac') > -1 || userAgent.indexOf('mac') > -1) {
            return 'mac';
        } else if (platform.indexOf('win') > -1 || userAgent.indexOf('win') > -1) {
            return 'windows';
        } else if (userAgent.indexOf('chrome') > -1) {
            return 'chrome';
        } else {
            return 'other';
        }
    }

    function highlightDownloadButton() {
        const platform = detectPlatform();
        const $downloadLinks = $("#download .dl li");
        
        $downloadLinks.removeClass("highlighted");
        
        if (platform === 'mac') {
            $downloadLinks.filter(function() {
                return $(this).text().includes('macOS');
            }).addClass("highlighted");
        } else if (platform === 'windows') {
            $downloadLinks.filter(function() {
                return $(this).text().includes('Windows') || $(this).text().includes('Microsoft Store');
            }).addClass("highlighted");
        } else if (platform === 'chrome') {
            $downloadLinks.filter(function() {
                return $(this).text().includes('Chrome');
            }).addClass("highlighted");
        }
    }

    highlightDownloadButton();

    !function(t,s,e){"use strict";var i=function(t,s){var i=this;this.el=t,this.options={},Object.keys(r).forEach(function(t){i.options[t]=r[t]}),Object.keys(s).forEach(function(t){i.options[t]=s[t]}),this.isInput="input"===this.el.tagName.toLowerCase(),this.attr=this.options.attr,this.showCursor=!this.isInput&&this.options.showCursor,this.elContent=this.attr?this.el.getAttribute(this.attr):this.el.textContent,this.contentType=this.options.contentType,this.typeSpeed=this.options.typeSpeed,this.startDelay=this.options.startDelay,this.backSpeed=this.options.backSpeed,this.backDelay=this.options.backDelay,this.fadeOut=this.options.fadeOut,this.fadeOutClass=this.options.fadeOutClass,this.fadeOutDelay=this.options.fadeOutDelay,e&&this.options.stringsElement instanceof e?this.stringsElement=this.options.stringsElement[0]:this.stringsElement=this.options.stringsElement,this.strings=this.options.strings,this.strPos=0,this.arrayPos=0,this.stopNum=0,this.loop=this.options.loop,this.loopCount=this.options.loopCount,this.curLoop=0,this.stop=!1,this.cursorChar=this.options.cursorChar,this.shuffle=this.options.shuffle,this.sequence=[],this.build()};i.prototype={constructor:i,init:function(){var t=this;t.timeout=setTimeout(function(){for(var s=0;s<t.strings.length;++s)t.sequence[s]=s;t.shuffle&&(t.sequence=t.shuffleArray(t.sequence)),t.typewrite(t.strings[t.sequence[t.arrayPos]],t.strPos)},t.startDelay)},build:function(){var t=this;if(this.showCursor===!0&&(this.cursor=s.createElement("span"),this.cursor.className="typed-cursor",this.cursor.innerHTML=this.cursorChar,this.el.parentNode&&this.el.parentNode.insertBefore(this.cursor,this.el.nextSibling)),this.stringsElement){this.strings=[],this.stringsElement.style.display="none";var e=Array.prototype.slice.apply(this.stringsElement.children);e.forEach(function(s){t.strings.push(s.innerHTML)})}this.init()},typewrite:function(t,s){if(this.stop!==!0){this.fadeOut&&this.el.classList.contains(this.fadeOutClass)&&(this.el.classList.remove(this.fadeOutClass),this.cursor.classList.remove(this.fadeOutClass));var e=Math.round(70*Math.random())+this.typeSpeed,i=this;i.timeout=setTimeout(function(){var e=0,r=t.substr(s);if("^"===r.charAt(0)){var o=1;/^\^\d+/.test(r)&&(r=/\d+/.exec(r)[0],o+=r.length,e=parseInt(r)),t=t.substring(0,s)+t.substring(s+o)}if("html"===i.contentType){var n=t.substr(s).charAt(0);if("<"===n||"&"===n){var a="",h="";for(h="<"===n?">":";";t.substr(s+1).charAt(0)!==h&&(a+=t.substr(s).charAt(0),s++,!(s+1>t.length)););s++,a+=h}}i.timeout=setTimeout(function(){if(s===t.length){if(i.options.onStringTyped(i.arrayPos),i.arrayPos===i.strings.length-1&&(i.options.callback(),i.curLoop++,i.loop===!1||i.curLoop===i.loopCount))return;i.timeout=setTimeout(function(){i.backspace(t,s)},i.backDelay)}else{0===s&&i.options.preStringTyped(i.arrayPos);var e=t.substr(0,s+1);i.attr?i.el.setAttribute(i.attr,e):i.isInput?i.el.value=e:"html"===i.contentType?i.el.innerHTML=e:i.el.textContent=e,s++,i.typewrite(t,s)}},e)},e)}},backspace:function(t,s){var e=this;if(this.stop!==!0){if(this.fadeOut)return void this.initFadeOut();var i=Math.round(70*Math.random())+this.backSpeed;e.timeout=setTimeout(function(){if("html"===e.contentType&&">"===t.substr(s).charAt(0)){for(var i="";"<"!==t.substr(s-1).charAt(0)&&(i-=t.substr(s).charAt(0),s--,!(s<0)););s--,i+="<"}var r=t.substr(0,s);e.replaceText(r),s>e.stopNum?(s--,e.backspace(t,s)):s<=e.stopNum&&(e.arrayPos++,e.arrayPos===e.strings.length?(e.arrayPos=0,e.shuffle&&(e.sequence=e.shuffleArray(e.sequence)),e.init()):e.typewrite(e.strings[e.sequence[e.arrayPos]],s))},i)}},initFadeOut:function(){return self=this,this.el.className+=" "+this.fadeOutClass,this.cursor.className+=" "+this.fadeOutClass,setTimeout(function(){self.arrayPos++,self.replaceText(""),self.typewrite(self.strings[self.sequence[self.arrayPos]],0)},self.fadeOutDelay)},replaceText:function(t){this.attr?this.el.setAttribute(this.attr,t):this.isInput?this.el.value=t:"html"===this.contentType?this.el.innerHTML=t:this.el.textContent=t},shuffleArray:function(t){var s,e,i=t.length;if(i)for(;--i;)e=Math.floor(Math.random()*(i+1)),s=t[e],t[e]=t[i],t[i]=s;return t},reset:function(){var t=this;clearInterval(t.timeout);this.el.getAttribute("id");this.el.textContent="","undefined"!=typeof this.cursor&&"undefined"!=typeof this.cursor.parentNode&&this.cursor.parentNode.removeChild(this.cursor),this.strPos=0,this.arrayPos=0,this.curLoop=0,this.options.resetCallback()}},i["new"]=function(t,e){var r=Array.prototype.slice.apply(s.querySelectorAll(t));r.forEach(function(t){var s=t._typed,r="object"==typeof e&&e;s&&s.reset(),t._typed=s=new i(t,r),"string"==typeof e&&s[e]()})},e&&(e.fn.typed=function(t){return this.each(function(){var s=e(this),r=s.data("typed"),o="object"==typeof t&&t;r&&r.reset(),s.data("typed",r=new i(this,o)),"string"==typeof t&&r[t]()})}),t.Typed=i;var r={strings:["These are the default values...","You know what you should do?","Use your own!","Have a great day!"],stringsElement:null,typeSpeed:0,startDelay:0,backSpeed:0,shuffle:!1,backDelay:500,fadeOut:!1,fadeOutClass:"typed-fade-out",fadeOutDelay:500,loop:!1,loopCount:!1,showCursor:!0,cursorChar:"|",attr:null,contentType:"html",callback:function(){},preStringTyped:function(){},onStringTyped:function(){},resetCallback:function(){}}}(window,document,window.jQuery);

    $('img').on('dragstart', function(event) { event.preventDefault(); });

    $(".slog").typed({
        strings: ["those who are on Twitter 24/7.", "those who simply want more.", "those who live for the dank memes.", "those who want a better TweetDeck.", "those who get real work done."],
        typeSpeed: 2,
        callback: function() {
            $(".typed-cursor").fadeOut();
        }
    });

    $(document).ready(function(){
        $('a[href^="#"]').on('click',function (e) {
            e.preventDefault();

            var target = this.hash;
            var $target = $(target);

            $('html, body').stop().animate({
                'scrollTop': $target.offset().top
            }, 900, 'swing', function () {
                window.location.hash = target;
            });
        });
    });

    function showLoadingState() {
        $("#download .error-message, #download .retry-message, #download .loading-message").remove();
        $("#download .meta").prepend('<div class="loading-message" style="color: #31708f; margin-top: 10px; padding: 10px; background-color: #d9edf7; border-radius: 4px; border: 1px solid #bce8f1;">正在获取最新版本信息...</div>');
    }

    function showRetryState(retriesLeft, autoRetryInSeconds) {
        $("#download .error-message, #download .retry-message, #download .loading-message").remove();
        
        var retryHtml = '<div class="retry-message" style="color: #8a6d3b; margin-top: 10px; padding: 15px; background-color: #fcf8e3; border-radius: 4px; border: 1px solid #faebcc;">';
        retryHtml += '<strong>获取版本信息失败，正在准备重试...</strong><br><br>';
        retryHtml += '剩余重试次数：' + retriesLeft + ' 次<br>';
        
        if (autoRetryInSeconds > 0) {
            retryHtml += '将在 <span id="retry-countdown">' + autoRetryInSeconds + '</span> 秒后自动重试<br><br>';
        }
        
        retryHtml += '您可以：<br>';
        retryHtml += '• <a href="#" onclick="fetchLatestRelease(3); return false;" style="color: #8a6d3b; text-decoration: underline; font-weight: bold;">立即重试</a><br>';
        retryHtml += '• <a href="https://github.com/wt3518274242/8291/releases" target="_blank" style="color: #8a6d3b; text-decoration: underline;">手动前往下载页面</a>';
        retryHtml += '</div>';
        
        $("#download .meta").prepend(retryHtml);
        
        if (autoRetryInSeconds > 0) {
            var countdown = autoRetryInSeconds;
            var countdownInterval = setInterval(function() {
                countdown--;
                var $countdownEl = $("#retry-countdown");
                if ($countdownEl.length > 0 && countdown > 0) {
                    $countdownEl.text(countdown);
                } else {
                    clearInterval(countdownInterval);
                }
            }, 1000);
        }
    }

    function showErrorState() {
        $("#download .error-message, #download .retry-message, #download .loading-message").remove();
        
        var errorHtml = '<div class="error-message" style="color: #a94442; margin-top: 10px; padding: 20px; background-color: #f2dede; border-radius: 4px; border: 1px solid #ebccd1;">';
        errorHtml += '<strong style="font-size: 16px;">⚠️ 无法获取最新版本信息</strong><br><br>';
        errorHtml += '<div style="margin-bottom: 15px;">';
        errorHtml += '<strong>可能的原因：</strong><br>';
        errorHtml += '1. 网络连接不稳定<br>';
        errorHtml += '2. GitHub API 暂时不可用<br>';
        errorHtml += '3. 防火墙或代理设置问题';
        errorHtml += '</div>';
        errorHtml += '<div style="background-color: #fff; padding: 15px; border-radius: 4px; margin-bottom: 15px;">';
        errorHtml += '<strong style="color: #333;">您可以尝试以下解决方案：</strong><br><br>';
        errorHtml += '✅ <strong>方案一：</strong><a href="#" onclick="fetchLatestRelease(3); return false;" style="color: #337ab7; text-decoration: underline; font-weight: bold;">点击这里立即重试</a><br><br>';
        errorHtml += '✅ <strong>方案二：</strong><a href="https://github.com/wt3518274242/8291/releases" target="_blank" style="color: #337ab7; text-decoration: underline; font-weight: bold;">直接前往 GitHub 下载页面</a><br><br>';
        errorHtml += '✅ <strong>方案三：</strong>检查您的网络连接后刷新页面重试';
        errorHtml += '</div>';
        errorHtml += '<div style="color: #666; font-size: 12px;">';
        errorHtml += '提示：即使无法获取版本信息，您仍然可以通过下方的下载按钮访问 GitHub 发布页面。';
        errorHtml += '</div>';
        errorHtml += '</div>';
        
        $("#download .meta").prepend(errorHtml);
        
        $("#download li a").each(function() {
            if($(this).attr("href") == "" || $(this).attr("href") == "#"){
                $(this).attr("href", "https://github.com/wt3518274242/8291/releases")
            }
        })
    }

    function fetchLatestRelease(retries = 3) {
        showLoadingState();
        
        $.ajax({
            url: "https://api.github.com/repos/wt3518274242/8291/releases/latest",
            dataType: "text",
            timeout: 10000,
            success: function(data) {
                try {
                    var data = $.parseJSON(data);
                    var downloads = data["assets"]
                    var w64 = ""
                    var mac = ""

                    for(download in downloads){
                        if(downloads[download].name.includes("darwin")){
                            mac = downloads[download].browser_download_url;
                        }

                        if(downloads[download].name == "TweetenSetup.exe"){
                            w64 = downloads[download].browser_download_url;
                        }

                    }

                                
                    $("#download li a").each(function() {
                        if($(this).attr("href") == "" || $(this).attr("href") == "#"){

                            if($(this)[0].textContent.includes("macOS")){
                                if (mac == ""){
                                    fetchWithRetry('https://raw.githubusercontent.com/wt3518274242/8291/master/auto_updater.json', 2).then((latestMac) => {
                                        $(this).attr("href", latestMac.url)
                                    }).catch(() => {
                                        $(this).attr("href", "https://github.com/wt3518274242/8291/releases")
                                    });
                                } else{
                                    $(this).attr("href", mac)
                                }
                                 
                            }

                            if($(this)[0].textContent.includes("64-bit")){
                                if (w64 == ""){
                                    $(this).attr("href", "https://github.com/wt3518274242/8291/releases")
                                } else {
                                    $(this).attr("href", w64)
                                }
                            }
                        }
                    })
                    
                    $("#download .error-message, #download .retry-message, #download .loading-message").remove();
                } catch (e) {
                    handleFetchError(retries);
                }
            },
            error: function(jqXHR, textStatus, errorThrown) {
                handleFetchError(retries);
            }
        });
    }

    function handleFetchError(retries) {
        if (retries > 0) {
            showRetryState(retries, 3);
            
            setTimeout(function() {
                var $retryMessage = $("#download .retry-message");
                if ($retryMessage.length > 0) {
                    fetchLatestRelease(retries - 1);
                }
            }, 3000);
        } else {
            showErrorState();
        }
    }

    function fetchWithRetry(url, retries) {
        return new Promise((resolve, reject) => {
            const fetchWithRetryInternal = (attemptsLeft) => {
                fetch(url, { timeout: 8000 }).then((response) => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.json();
                }).then((data) => {
                    resolve(data);
                }).catch((error) => {
                    if (attemptsLeft > 0) {
                        setTimeout(() => {
                            fetchWithRetryInternal(attemptsLeft - 1);
                        }, 1000);
                    } else {
                        reject(error);
                    }
                });
            };
            
            fetchWithRetryInternal(retries);
        });
    }

    window.fetchLatestRelease = fetchLatestRelease;

    fetchLatestRelease(3);

     $("#download .mac em").on("click", (e) => {
         $("#download .tutorial").slideToggle();
         $("#download img").toggle()

         setTimeout(() => {
             document.querySelector("#download blockquote iframe").scrollIntoView({ behavior: 'smooth' })
         }, 300)
     })
});