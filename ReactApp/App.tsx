import * as React from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import HomeScreen from "./screens/HomeScreen";
import RemindersScreen from "./screens/RemindersScreen";
import FamilyScreen from "./screens/FamilyScreen";
import AboutScreen from "./screens/AboutScreen";
import ProfileScreen from "./screens/ProfileScreen";
import AddReminderScreen from "./screens/AddReminderScreen";
import AddFamilyScreen from "./screens/AddFamilyScreen";
import AddAppointmentScreen from "./screens/AddAppointmentScreen";
import EditReminderScreen from "./screens/EditReminderScreen";
import EditAppointmentScreen from "./screens/EditAppointmentScreen";
import EditProfileScreen from "./screens/EditProfileScreen";
import ResetPasswordScreen from "./screens/ResetPasswordScreen";
import EditFamilyScreen from "./screens/EditFamilyScreen";

const Stack = createNativeStackNavigator();

const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#001F54",
  },
};

export default function App() {
  return (
    <NavigationContainer theme={MyTheme}>
      <Stack.Navigator initialRouteName="Login">
        
        {/* AUTHENTICATION SCREENS */}
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Signup"
          component={SignupScreen}
          options={{ headerShown: false }}
        />

        {/*HOME SCREEN */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            headerStyle: { backgroundColor: "#001F54" },
            headerTintColor: "#fff",
          }}
        />

        {/* REMINDERS */}
        <Stack.Screen
          name="Reminders"
          component={RemindersScreen}
          options={{
            headerStyle: { backgroundColor: "#001F54" },
            headerTintColor: "#fff",
          }}
        />

        <Stack.Screen
          name="AddReminder"
          component={AddReminderScreen}
          options={{
            title: "Add Reminder",
            headerStyle: { backgroundColor: "#001F54" },
            headerTintColor: "#fff",
          }}
        />

        <Stack.Screen
          name="EditReminder"
          component={EditReminderScreen}
          options={{
            title: "Edit Reminder",
            headerStyle: { backgroundColor: "#001F54" },
            headerTintColor: "#fff",
          }}
        />

        {/* APPOINTMENTS */}
        <Stack.Screen
          name="AddAppointment"
          component={AddAppointmentScreen}
          options={{
            title: "Add Appointment",
            headerStyle: { backgroundColor: "#001F54" },
            headerTintColor: "#fff",
          }}
        />

        <Stack.Screen
          name="EditAppointment"
          component={EditAppointmentScreen}
          options={{
            title: "Edit Appointment",
            headerStyle: { backgroundColor: "#001F54" },
            headerTintColor: "#fff",
          }}
        />

        {/* FAMILY */}
        <Stack.Screen
          name="Family"
          component={FamilyScreen}
          options={{
            headerStyle: { backgroundColor: "#001F54" },
            headerTintColor: "#fff",
          }}
        />

        <Stack.Screen
          name="AddFamily"
          component={AddFamilyScreen}
          options={{
            title: "Add Family",
            headerStyle: { backgroundColor: "#001F54" },
            headerTintColor: "#fff",
          }}
        />

        {/* ABOUT */}
        <Stack.Screen
          name="About"
          component={AboutScreen}
          options={{
            headerStyle: { backgroundColor: "#001F54" },
            headerTintColor: "#fff",
          }}
        />

        {/* PROFILE */}
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            headerStyle: { backgroundColor: "#001F54" },
            headerTintColor: "#fff",
            title: "Profile",
          }}
        />

        {/*EDIT PROFILE */}
        <Stack.Screen
          name="EditProfile"
          component={EditProfileScreen}
          options={{
            title: "Edit Profile",
            headerStyle: { backgroundColor: "#001F54" },
            headerTintColor: "#fff",
          }}
        />

        {/* RESET PASSWORD */}
        <Stack.Screen
          name="ResetPassword"
          component={ResetPasswordScreen}
          options={{
            title: "Reset Password",
            headerStyle: { backgroundColor: "#001F54" },
            headerTintColor: "#fff",
          }}
        />
        <Stack.Screen 
        name="EditFamily" 
        component={EditFamilyScreen} 
        options={{
            title: "Edit Family ",
            headerStyle: { backgroundColor: "#001F54" },
            headerTintColor: "#fff",
          }}
        
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
