import { registerRootComponent } from "expo";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { DarkTheme, DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { useColorScheme } from "react-native";
import AuthStack from "./navigation/AuthStack";
import MainStack from "./navigation/MainStack";
import * as Notifications from 'expo-notifications';
import { useEffect, useState } from "react";
import { registerForPushNotificationsAsync } from "./utils/notification";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export default function App() {

    const [expoPushToken, setExpoPushToken] = useState("");
    const [notification, setNotification] = useState<
    Notifications.Notification | undefined
    >(undefined);
    const colorScheme = useColorScheme();

    useEffect(() => {
    return () => {
      // Cleanup funktion
      // Köras när komponenten ska avmonteras eller stängas
    };
    // Tom array = Funktionen körs endast en gång vid komponents start, och inte mer.
  }, []);

    useEffect(() => {
        registerForPushNotificationsAsync() // Kommer att begära tillåtelse för notiser från användaren.
        .then((token) => {
            console.log("MIN NOTIS-TOKEN:", token);

            setExpoPushToken(token ?? "");
        }) // Vi får en notis-token. Spara i backend.
        .catch((error: any) => setExpoPushToken(`${error}`)); // Hantera eventuella fel.

        const notificationListener = Notifications.addNotificationReceivedListener(
        (notification) => {
            // Vår egna logik. Vi får en notification.
            // T.ex. visa en popup / alert

            console.log("NOTIFICATION RECEIVED!!!!", notification);
            notification.request.content.data;
            setNotification(notification);
        }
        );

        const responseListener =
        Notifications.addNotificationResponseReceivedListener((response) => {});

        return () => {
        notificationListener.remove();
        responseListener.remove();
        };
    }, []);

    const isLoggedIn = true;
    
    return (
        <SafeAreaProvider>
            <NavigationContainer 
                theme={colorScheme === "dark" ? DarkTheme : DefaultTheme }
            >
                { isLoggedIn && <MainStack />}

                { !isLoggedIn && <AuthStack />}
            
            </NavigationContainer>  
        </SafeAreaProvider>  
    );
}

registerRootComponent (App);