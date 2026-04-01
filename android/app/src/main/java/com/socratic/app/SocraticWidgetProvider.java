package com.socratic.app;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.SharedPreferences;
import android.widget.RemoteViews;

/**
 * SocraticWidgetProvider
 *
 * Reads the daily Socratic quote from the SharedPreferences store that
 * the Capacitor Preferences plugin writes to, then renders it in the widget.
 *
 * Keys written by @capacitor/preferences with group "group.com.socratic.app":
 *   - "widget_quote"  → the quote text
 *   - "widget_author" → the author name
 *   - "widget_date"   → the date string (for staleness checks)
 */
public class SocraticWidgetProvider extends AppWidgetProvider {

    // This filename must match what @capacitor/preferences uses for the group.
    // Capacitor stores preferences in a file named after the group identifier.
    private static final String PREFS_NAME = "group.com.socratic.app";

    private static final String KEY_QUOTE  = "widget_quote";
    private static final String KEY_AUTHOR = "widget_author";

    private static final String DEFAULT_QUOTE  = "The unexamined life is not worth living.";
    private static final String DEFAULT_AUTHOR = "Socrates";

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String quote  = prefs.getString(KEY_QUOTE,  DEFAULT_QUOTE);
        String author = prefs.getString(KEY_AUTHOR, DEFAULT_AUTHOR);

        for (int widgetId : appWidgetIds) {
            RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.socratic_widget);
            views.setTextViewText(R.id.widget_quote, quote);
            views.setTextViewText(R.id.widget_author, "— " + author.toUpperCase());
            appWidgetManager.updateAppWidget(widgetId, views);
        }
    }
}
