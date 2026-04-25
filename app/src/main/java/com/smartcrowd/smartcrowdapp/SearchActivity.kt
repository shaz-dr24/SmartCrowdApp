package com.smartcrowd.smartcrowdapp

import android.os.Bundle
import android.webkit.*
import android.app.Activity

class SearchActivity : Activity() {

    private lateinit var webView: WebView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        webView = WebView(this)
        setContentView(webView)

        webView.settings.apply {
            javaScriptEnabled      = true
            domStorageEnabled      = true
            allowFileAccess        = true
            allowContentAccess     = true
            setSupportZoom(true)
            builtInZoomControls    = false
            displayZoomControls    = false
        }

        // Allow geolocation (not needed for search but keeps consistency)
        webView.webChromeClient = object : WebChromeClient() {
            override fun onGeolocationPermissionsShowPrompt(
                origin: String?,
                callback: GeolocationPermissions.Callback?
            ) {
                callback?.invoke(origin, true, false)
            }
        }

        webView.webViewClient = WebViewClient()
        webView.loadUrl("file:///android_asset/search.html")
    }
}