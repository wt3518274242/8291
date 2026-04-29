$( document ).ready(function() {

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

    qs = document.location.search.split('+').join(' ');

    var params = {},
        tokens,
        re = /[?&]?([^=]+)=([^&]*)/g;

    while (tokens = re.exec(qs)) {
        params[decodeURIComponent(tokens[1])] = decodeURIComponent(tokens[2]);
    }

    function showReleaseLoading() {
        $(".indicator").html('<div style="color: #31708f; padding: 15px; background-color: #d9edf7; border-radius: 4px; border: 1px solid #bce8f1; text-align: center;">正在加载版本信息...</div>');
    }

    function showReleaseRetry(retriesLeft, autoRetryInSeconds, retryFunction) {
        var retryHtml = '<div style="color: #8a6d3b; padding: 20px; background-color: #fcf8e3; border-radius: 4px; border: 1px solid #faebcc;">';
        retryHtml += '<strong>获取版本信息失败，正在准备重试...</strong><br><br>';
        retryHtml += '剩余重试次数：' + retriesLeft + ' 次<br>';
        
        if (autoRetryInSeconds > 0) {
            retryHtml += '将在 <span class="release-retry-countdown">' + autoRetryInSeconds + '</span> 秒后自动重试<br><br>';
        }
        
        retryHtml += '您可以：<br>';
        retryHtml += '• <a href="#" onclick="' + retryFunction + '; return false;" style="color: #8a6d3b; text-decoration: underline; font-weight: bold;">立即重试</a><br>';
        retryHtml += '• <a href="https://github.com/wt3518274242/8291/releases" target="_blank" style="color: #8a6d3b; text-decoration: underline;">直接访问 GitHub 发布页面</a>';
        retryHtml += '</div>';
        
        $(".indicator").html(retryHtml);
        
        if (autoRetryInSeconds > 0) {
            var countdown = autoRetryInSeconds;
            var countdownInterval = setInterval(function() {
                countdown--;
                var $countdownEl = $(".release-retry-countdown");
                if ($countdownEl.length > 0 && countdown > 0) {
                    $countdownEl.text(countdown);
                } else {
                    clearInterval(countdownInterval);
                }
            }, 1000);
        }
    }

    function showReleaseError(showAllReleasesButton) {
        var errorHtml = '<div style="color: #a94442; padding: 25px; background-color: #f2dede; border-radius: 4px; border: 1px solid #ebccd1;">';
        errorHtml += '<strong style="font-size: 18px;">⚠️ 无法加载版本信息</strong><br><br>';
        errorHtml += '<div style="margin-bottom: 20px;">';
        errorHtml += '<strong>可能的原因：</strong><br>';
        errorHtml += '1. 网络连接问题<br>';
        errorHtml += '2. GitHub API 访问受限<br>';
        errorHtml += '3. 代理或防火墙设置';
        errorHtml += '</div>';
        errorHtml += '<div style="background-color: #fff; padding: 18px; border-radius: 4px; margin-bottom: 15px;">';
        errorHtml += '<strong style="color: #333;">解决方案：</strong><br><br>';
        
        if (showAllReleasesButton) {
            errorHtml += '✅ <strong>方案一：</strong><a href="#" onclick="loadAllReleases(); return false;" style="color: #337ab7; text-decoration: underline; font-weight: bold;">尝试加载所有版本列表</a><br><br>';
        }
        
        errorHtml += '✅ <strong>方案二：</strong><a href="https://github.com/wt3518274242/8291/releases" target="_blank" style="color: #337ab7; text-decoration: underline; font-weight: bold;">直接访问 GitHub 查看所有版本</a><br><br>';
        errorHtml += '✅ <strong>方案三：</strong>检查网络连接后刷新页面重试';
        errorHtml += '</div>';
        errorHtml += '</div>';
        
        $(".indicator").html(errorHtml);
    }

    function fetchSpecificVersion(version, retries = 3) {
        showReleaseLoading();
        
        $.ajax({
            url: "https://api.github.com/repos/wt3518274242/8291/releases/tags/" + version,
            dataType: "text",
            timeout: 10000,
            success: function(data) {
                try {
                    var data = $.parseJSON(data);

                    if(data.length != 0){
                        $("header .donthide").text(data.name)
                        $("header p").text("Tweeten " + data.tag_name + " changelog, and download links.")
                        var body = new showdown.Converter()
                        var body = body.makeHtml(data.body)
                        $(".timeline.container").append(body)
                        $(".indicator").remove();

                        $(".timeline.container").append('<div class="download-release-alt download-release"><span>Download Now:</span><a href="" class="dl-link" target="_blank" title="Download Tweeten for your Windows 7, 8, or 10 PC, today.">Windows (64-bit)</a><a href="" class="dl-link" target="_blank" title="Download Tweeten for your Mac, today.">macOS</a></div>')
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

                                    
                        $(".dl-link").each(function() {
                            if($(this).attr("href") == ""){
                                if($(this)[0].textContent.includes("macOS")){
                                    if (mac == ""){
                                        $(this).attr("href", "https://github.com/wt3518274242/8291/releases")
                                    } else {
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
                    } else{
                        loadAllReleases()
                    }
                } catch (e) {
                    handleReleaseError(version, retries, 'specific');
                }
            },
            error: function(err){
                if(err.status == 404){
                    $(".indicator").text("We couldn't find the details for version " + version + ". Here are the latest releases:")
                    loadAllReleases()
                } else {
                    handleReleaseError(version, retries, 'specific');
                }
            }
        });
    }

    function loadAllReleases(retries = 3) {
        showReleaseLoading();
        
        Date.prototype.formatMMDDYYYY = function(){
            return (this.getMonth() + 1) + 
            "/" +  this.getDate() +
            "/" +  this.getFullYear();
        }

        $.ajax({
            url: "https://api.github.com/repos/wt3518274242/8291/releases",
            dataType: "text",
            timeout: 10000,
            success: function(data) {
                try {
                    var data = $.parseJSON(data);

                    if(data.length != 0){
                        for(release in data){
                            var release = data[release]
                            var tag = release.tag_name
                            var body = new showdown.Converter()
                            var body = body.makeHtml(release.body)
                            var name = release.name
                            var releaseDate = new Date(release.published_at).formatMMDDYYYY();

                            $(".tweeten-release").append('<li><time class="tweeten_tmtime"><span>' + releaseDate + '</span> <span>' + tag + '</span></time><div class="tweeten_tmicon tweeten_tmicon-phone"></div><div class="tweeten_tmlabel"><h2>' + name + '</h2>' + body + '<div class="download-release"><span>Download Now:</span><a href="" class="dl-link" target="_blank" title="Download Tweeten for your Windows 7, 8, or 10 PC, today.">Windows (64-bit)</a><a href="" class="dl-link" target="_blank" title="Download Tweeten for your Mac, today.">macOS</a></div></div></li>');
     

                            var downloads = release["assets"]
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
                                        
                            $(".dl-link").each(function() {
                                if($(this).attr("href") == ""){
                                    if($(this)[0].textContent.includes("macOS")){
                                        if (mac == ""){
                                            $(this).attr("href", "https://github.com/wt3518274242/8291/releases")
                                        } else {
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
                        }     

                        
                        $(".indicator").fadeOut();
                    } else{
                        $(".indicator").text("No releases found, please check again later.")
                    }
                } catch (e) {
                    handleReleaseError(null, retries, 'all');
                }
            },
            error: function() {
                handleReleaseError(null, retries, 'all');
            }
        });
    }

    function handleReleaseError(version, retries, type) {
        if (retries > 0) {
            var retryFunction = type === 'specific' ? 
                'fetchSpecificVersion("' + version + '", 3)' : 
                'loadAllReleases(3)';
            
            showReleaseRetry(retries, 3, retryFunction);
            
            setTimeout(function() {
                var $indicator = $(".indicator");
                if ($indicator.length > 0 && $indicator.find('.release-retry-countdown').length > 0) {
                    if (type === 'specific') {
                        fetchSpecificVersion(version, retries - 1);
                    } else {
                        loadAllReleases(retries - 1);
                    }
                }
            }, 3000);
        } else {
            showReleaseError(type === 'specific');
            
            $(".dl-link").each(function() {
                if($(this).attr("href") == ""){
                    $(this).attr("href", "https://github.com/wt3518274242/8291/releases")
                }
            })
        }
    }

    window.fetchSpecificVersion = fetchSpecificVersion;
    window.loadAllReleases = loadAllReleases;

    var version = params["v"]

    if(version != undefined){
        fetchSpecificVersion(version, 3);
    } else{
        loadAllReleases(3);
    }
});