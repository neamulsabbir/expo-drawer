import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { DrawerContentComponentProps, DrawerContentScrollView } from "@react-navigation/drawer";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function CustomDrawerContent(props: DrawerContentComponentProps) {
	const router = useRouter();
	const colorScheme = useColorScheme();
	const colors = Colors[colorScheme ?? "light"];

	const menuItems = [
		{
			title: "Home",
			icon: "house.fill",
			route: "/(drawer)/index",
		},
		{
			title: "Explore",
			icon: "paperplane.fill",
			route: "/(drawer)/explore",
		},
		{
			title: "Modal",
			icon: "square.and.arrow.up",
			route: "/modal",
		},
	];

	const handleNavigation = (route: string) => {
		router.push(route as any);
		props.navigation.closeDrawer();
	};

	return (
		<DrawerContentScrollView
			{...props}
			contentContainerStyle={[styles.container, { backgroundColor: colors.background }]}
		>
			{/* Menu Items */}
			<View style={styles.menuContainer}>
				{menuItems.map((item, index) => (
					<TouchableOpacity
						key={index}
						style={[
							styles.menuItem,
							{
								backgroundColor: props.state.index === index ? colors.tabIconDefault : "transparent",
								borderLeftColor: props.state.index === index ? colors.tint : "transparent",
							},
						]}
						onPress={() => handleNavigation(item.route)}
					>
						<IconSymbol
							size={24}
							name={item.icon as any}
							color={props.state.index === index ? colors.tint : colors.text}
							style={styles.menuIcon}
						/>
						<Text
							style={[
								styles.menuText,
								{
									color: props.state.index === index ? colors.tint : colors.text,
									fontWeight: props.state.index === index ? "600" : "400",
								},
							]}
						>
							{item.title}
						</Text>
					</TouchableOpacity>
				))}
			</View>
		</DrawerContentScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	header: {
		padding: 20,
		borderBottomWidth: 1,
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 20,
	},
	headerIcon: {
		marginRight: 15,
	},
	headerTitle: {
		fontSize: 20,
		fontWeight: "bold",
	},
	menuContainer: {
		flex: 1,
		paddingHorizontal: 10,
	},
	menuItem: {
		flexDirection: "row",
		alignItems: "center",
		paddingVertical: 15,
		paddingHorizontal: 20,
		marginVertical: 2,
		borderRadius: 8,
		borderLeftWidth: 4,
	},
	menuIcon: {
		marginRight: 15,
	},
	menuText: {
		fontSize: 16,
	},
	footer: {
		padding: 20,
		borderTopWidth: 1,
		marginTop: 20,
	},
	footerText: {
		fontSize: 12,
		textAlign: "center",
		opacity: 0.7,
	},
});
