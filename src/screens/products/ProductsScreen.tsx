import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  addToCart,
  removeFromCart,
  selectCartItems,
  selectCartCount,
} from "../../redux/slices/cartSlice";
import Ionicons from "@expo/vector-icons/Ionicons";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
};

const fetchProducts = async (): Promise<Product[]> => {
  const res = await axios.get("https://fakestoreapi.com/products");
  return res.data;
};

export default function ProductsScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const cartCount = useSelector(selectCartCount);

  const { data, isLoading, error } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const renderItem = ({ item }: { item: Product }) => {
    const cartItem = cartItems.find((c) => c.id === String(item.id));
    const quantity = cartItem ? cartItem.quantity : 0;
  
    return (
      <View style={styles.card}>
        <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
        <View style={styles.info}>
          <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
  
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color="#f5a623" />
            <Text style={styles.ratingText}>
              {item.rating.rate} ({item.rating.count})
            </Text>
          </View>
  
          <Text style={styles.price}>₹{item.price}</Text>
  
          <View style={styles.actionRow}>
            {quantity > 0 ? (
              <View style={styles.cartControls}>
                <TouchableOpacity
                  style={styles.cartBtn}
                  onPress={() => dispatch(removeFromCart(String(item.id)))}
                >
                  <Text style={styles.btnText}>-</Text>
                </TouchableOpacity>
  
                <Text style={styles.qty}>{quantity}</Text>
  
                <TouchableOpacity
                  style={styles.cartBtn}
                  onPress={() =>
                    dispatch(
                      addToCart({ 
                        id: String(item.id), 
                        title: item.title, 
                        price: item.price, 
                        image: item.image 
                      })
                    )
                  }
                >
                  <Text style={styles.btnText}>+</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.addBtn}
                onPress={() =>
                  dispatch(
                    addToCart({ 
                      id: String(item.id), 
                      title: item.title, 
                      price: item.price, 
                      image: item.image 
                    })
                  )
                }
              >
                <Text style={styles.addText}>+ Add</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    );
  };
  

  if (isLoading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#2874F0" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Failed to load products</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f1f2f6" }}>
      {/* Cart Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Products</Text>
        <TouchableOpacity
          style={styles.cartIcon}
          onPress={() => navigation.navigate("RootTabs", { screen: "Cart"})}
        >
          <Ionicons name="cart" size={22} color="#fff" />
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Product List */}
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#2874F0",
    padding: 12,
  },
  headerText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  cartIcon: {
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: -5,
    right: -10,
    backgroundColor: "red",
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginVertical: 6,
    marginHorizontal: 10,
    borderRadius: 6,
    padding: 10,
    elevation: 2,
  },
  image: {
    width: 90,
    height: 90,
    marginRight: 10,
  },
  info: {
    flex: 1,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 13,
    fontWeight: "500",
    color: "#333",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  ratingText: {
    fontSize: 12,
    color: "#666",
    marginLeft: 4,
  },
  price: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111",
    marginVertical: 4,
  },
  actionRow: {
    marginTop: 6,
  },
  addBtn: {
    backgroundColor: "#2874F0",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 4,
    alignSelf: "flex-start",
  },
  addText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  cartControls: {
    flexDirection: "row",
    alignItems: "center",
  },
  cartBtn: {
    backgroundColor: "#2874F0",
    borderRadius: 4,
    width: 28,
    height: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  qty: {
    marginHorizontal: 8,
    fontSize: 14,
    fontWeight: "600",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
