package com.dxn.stockpoint.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

// Palette tokens
val ForestGreen = Color(0xFF054A29)
val EmeraldGreen = Color(0xFF0A723D)
val LightGreen = Color(0xFFE2EBE4)
val GlassBackground = Color(0xCCFFFFFF)
val GlassBorder = Color(0x66FFFFFF)
val DarkText = Color(0xFF1C3322)
val AccentGold = Color(0xFFB8860B)

val OceanBlue = Color(0xFF0B3D91)
val OceanTeal = Color(0xFF0F766E)
val OceanLight = Color(0xFFE0F2FE)
val SunsetOrange = Color(0xFFC2410C)
val SunsetAmber = Color(0xFFF59E0B)

enum class AppTheme(val label: String) {
    FOREST("Forest (light)"),
    FOREST_DARK("Forest (dark)"),
    OCEAN("Ocean (light)"),
    SUNSET("Sunset (light)")
}

private val ForestLightScheme = lightColorScheme(
    primary = ForestGreen,
    secondary = EmeraldGreen,
    tertiary = AccentGold,
    background = Color(0xFFF0F4F1),
    surface = GlassBackground,
    onPrimary = Color.White,
    onSecondary = Color.White,
    onBackground = DarkText,
    onSurface = DarkText
)

private val ForestDarkScheme = darkColorScheme(
    primary = Color(0xFF4ADE80),
    secondary = Color(0xFF22C55E),
    tertiary = AccentGold,
    background = Color(0xFF0B1F14),
    surface = Color(0xFF12261A),
    onPrimary = Color(0xFF052E16),
    onSecondary = Color(0xFF052E16),
    onBackground = Color(0xFFE2EBE4),
    onSurface = Color(0xFFE2EBE4)
)

private val OceanScheme = lightColorScheme(
    primary = OceanBlue,
    secondary = OceanTeal,
    tertiary = SunsetAmber,
    background = Color(0xFFF0F9FF),
    surface = Color(0xFFFFFFFF),
    onPrimary = Color.White,
    onSecondary = Color.White,
    onBackground = Color(0xFF0C2D48),
    onSurface = Color(0xFF0C2D48)
)

private val SunsetScheme = lightColorScheme(
    primary = SunsetOrange,
    secondary = SunsetAmber,
    tertiary = ForestGreen,
    background = Color(0xFFFFF7ED),
    surface = Color(0xFFFFFFFF),
    onPrimary = Color.White,
    onSecondary = Color(0xFF1C1917),
    onBackground = Color(0xFF1C1917),
    onSurface = Color(0xFF1C1917)
)

@Composable
fun DXNStockpointTheme(theme: AppTheme = AppTheme.FOREST, content: @Composable () -> Unit) {
    val scheme = when (theme) {
        AppTheme.FOREST -> ForestLightScheme
        AppTheme.FOREST_DARK -> ForestDarkScheme
        AppTheme.OCEAN -> OceanScheme
        AppTheme.SUNSET -> SunsetScheme
    }
    MaterialTheme(colorScheme = scheme, content = content)
}
