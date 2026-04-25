package com.smartcrowd.smartcrowdapp

import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            HomeScreen(this)
        }
    }
}

@Composable
fun HomeScreen(activity: ComponentActivity) {

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(20.dp),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {

        Button(
            onClick = {
                activity.startActivity(Intent(activity, HolidaysActivity::class.java))
            },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("Show Important Dates")
        }

        Spacer(modifier = Modifier.height(20.dp))

        Button(
            onClick = {
                activity.startActivity(Intent(activity, MapActivity::class.java))
            },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("Your Current Location")
        }

        Spacer(modifier = Modifier.height(20.dp))

        Button(
            onClick = {
                activity.startActivity(Intent(activity, SearchActivity::class.java))
            },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("Search a Place")
        }
    }
}