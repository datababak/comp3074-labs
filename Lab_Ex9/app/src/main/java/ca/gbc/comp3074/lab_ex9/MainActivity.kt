
package ca.gbc.comp3074.lab_ex9

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import ca.gbc.comp3074.lab_ex9.ui.theme.Lab_Ex9Theme

class MainActivity : ComponentActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        enableEdgeToEdge()

        setContent {
            Lab_Ex9Theme {
                ContactApp()
            }
        }
    }
}
