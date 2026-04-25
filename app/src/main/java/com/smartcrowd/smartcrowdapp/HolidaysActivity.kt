package com.smartcrowd.smartcrowdapp

import android.app.Activity
import android.os.Bundle
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import android.view.WindowManager

class HolidaysActivity : Activity() {

    private lateinit var webView: WebView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        window.clearFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN)

        webView = WebView(this)
        setContentView(webView)

        webView.settings.apply {
            javaScriptEnabled   = true
            domStorageEnabled   = true
            allowFileAccess     = true
            allowContentAccess  = true
            setSupportZoom(false)
            builtInZoomControls = false
        }

        webView.webChromeClient = WebChromeClient()
        webView.webViewClient   = WebViewClient()

        webView.loadUrl("file:///android_asset/holidays.html")
    }

    override fun onBackPressed() {
        if (webView.canGoBack()) webView.goBack() else super.onBackPressed()
    }
}