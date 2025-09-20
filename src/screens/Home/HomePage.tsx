import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { LinearGradient } from "expo-linear-gradient";

const quickLinks = [
    { id: "1", title: "Flipkart" },
    { id: "2", title: "Pay" },
    { id: "3", title: "Travel" },
    { id: "4", title: "Grocery" },
];

const categories = [
    { id: "1", title: "Grocery" },
    { id: "2", title: "Beauty" },
    { id: "3", title: "Fashion" },
    { id: "4", title: "Sony Tv" },
    { id: "5", title: "Samsung" },
    { id: "6", title: "Furniture" },
    { id: "7", title: "Airpods" },
    { id: "8", title: "Idols" },
];

export default function HomeScreen({ navigation }: any) {
    
    const renderCategory = ({ item }: any) => (
        <TouchableOpacity
            style={styles.catItem}
            onPress={() => navigation.navigate("Products", { category: item.title })}
        >
            {/* Placeholder */}
            <View style={styles.catPlaceholder}>
                <Ionicons name="image-outline" size={28} color="#999" />
            </View>
            <Text style={styles.catText}>{item.title}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={{ flex: 1 }}>
            {/* Gradient BG */}
            <FlatList
                data={categories}
                keyExtractor={(item) => item.id}
                numColumns={4}
                renderItem={renderCategory}
                contentContainerStyle={styles.catList}
                ListHeaderComponent={
                    <LinearGradient colors={["#0092ED", "#FFFBFB"]} style={styles.gradient}>
                        <View style={{paddingHorizontal:15}}>
                            <View style={styles.quickRow}>
                                {quickLinks.map((link) => (
                                    <TouchableOpacity key={link.id} style={styles.quickItem}>
                                        <View style={styles.quickPlaceholder}>
                                            <Ionicons name="image-outline" size={20} color="#444" />
                                        </View>
                                        <Text style={styles.quickText}>{link.title}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            {/* Address Row */}
                            <View style={styles.addressRow}>
                                <Ionicons name="home" size={18} color="black" />
                                <Text style={styles.addressText}>
                                    Home : 13-22B Nagercoil, Kanyakumari, Tamilnadu
                                </Text>
                                <View style={styles.coinsBox}>
                                    <Ionicons name="logo-bitcoin" size={16} color="orange" />
                                    <Text style={{ marginLeft: 4, fontWeight: "600" }}>16</Text>
                                </View>
                            </View>

                            {/* Search Bar */}
                            <View style={styles.searchRow}>
                                <Ionicons name="search" size={18} color="gray" style={{ marginHorizontal: 8 }} />
                                <TextInput placeholder="Search here..." style={styles.searchInput} />
                                <Ionicons name="camera" size={20} color="gray" style={{ marginHorizontal: 6 }} />
                                <Ionicons name="qr-code" size={20} color="gray" style={{ marginHorizontal: 6 }} />
                            </View>

                            {/* Banner placeholder */}
                            <View style={styles.bannerPlaceholder}>
                                <Ionicons name="image-outline" size={40} color="#999" />
                                <Text style={{ color: "#999", marginTop: 4 }}>Banner</Text>
                            </View>
                        </View>
                    </LinearGradient>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    gradient: {
        flex: 1,
    },
    quickRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical:10,
        marginTop:50,
    },
    quickItem: {
        alignItems: "center",
        width: 70,
    },
    quickPlaceholder: {
        width: 55,
        height: 55,
        marginBottom: 6,
        borderRadius: 12,
        backgroundColor: "#FFD812",
        justifyContent: "center",
        alignItems: "center",
    },
    quickText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#222",
    },
    addressRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10,
    },
    addressText: {
        flex: 1,
        marginLeft: 6,
        fontSize: 12,
        color: "#333",
    },
    coinsBox: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFD812",
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
    },
    searchRow: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        borderRadius: 8,
        marginVertical: 10,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        paddingVertical: 8,
        color: "#333",
    },
    bannerPlaceholder: {
        // width: "94%",
        flex: 1,
        height: 160,
        borderRadius: 10,
        marginBottom: 10,
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
    },
    catList: {
        backgroundColor: "#fff",
        marginTop: 8,
    },
    catItem: {
        flex: 1,
        alignItems: "center",
        marginBottom: 16,
    },
    catPlaceholder: {
        width: 65,
        height: 65,
        borderRadius: 8,
        marginBottom: 4,
        backgroundColor: "#f0f0f0",
        justifyContent: "center",
        alignItems: "center",
    },
    catText: {
        fontSize: 12,
        textAlign: "center",
        color: "#333",
        fontWeight: "500",
    },
});
