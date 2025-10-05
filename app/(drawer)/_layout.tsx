import { Drawer } from "expo-router/drawer";
import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { CustomDrawerContent } from "@/components/custom-drawer-content";
import { CustomHeader } from "@/components/custom-header";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function DrawerLayout() {
	const colorScheme = useColorScheme();

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<Drawer
				drawerContent={(props) => <CustomDrawerContent {...props} />}
				screenOptions={{
					// drawerActiveTintColor: Colors[colorScheme ?? "light"].tint,
					// drawerInactiveTintColor: Colors[colorScheme ?? "light"].text,
					// headerShown: true,
					drawerStyle: {
						backgroundColor: Colors[colorScheme ?? "light"].background,
						width: "80%", // Set drawer width
					},
					// Enhanced swipe gesture configuration
					swipeEnabled: true, // Enable swipe gesture to open drawer
					swipeEdgeWidth: 100, // Width of the swipe area from the edge
					swipeMinDistance: 30, // Minimum distance for swipe gesture
					swipeVelocityThreshold: 500, // Velocity threshold for swipe gesture
					gestureHandlerProps: {
						// Enable simultaneous gesture recognition
						simultaneousHandlers: undefined,
						// Enable both edge and pan gestures
						enableTrackpadTwoFingerGesture: true,
					},
					// Drawer animation configuration
					drawerType: "slide", // Slide animation
					overlayColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent overlay
				}}
			>
				<Drawer.Screen
					name="index"
					options={{
						title: "Home",
						header: () => <CustomHeader title="Home" />,
						// drawerIcon: ({ color, size }) => <IconSymbol size={size} name="house.fill" color={color} />,
					}}
				/>
				<Drawer.Screen
					name="explore"
					options={{
						title: "Explore",
						header: () => <CustomHeader title="Explore" />,
						drawerIcon: ({ color, size }) => (
							<IconSymbol size={size} name="paperplane.fill" color={color} />
						),
					}}
				/>
			</Drawer>
		</GestureHandlerRootView>
	);
}
