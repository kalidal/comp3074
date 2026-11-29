package ca.gbc.comp3074.ali_kalid.webservicecontacts

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import ca.gbc.comp3074.ali_kalid.webservicecontacts.ui.theme.WebServiceContactsTheme

class MainActivity : ComponentActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        setContent {
            WebServiceContactsTheme {
                ContactApp()
            }
        }
    }
}