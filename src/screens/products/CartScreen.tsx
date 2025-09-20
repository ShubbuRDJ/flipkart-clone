import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, selectCartItems, clearCart, addToCart } from "../../redux/slices/cartSlice";

export default function CartScreen() {
  const items = useSelector(selectCartItems);
  const dispatch = useDispatch();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <Text style={styles.header}>
        My Cart ({items.reduce((sum, i) => sum + i.quantity, 0)})
      </Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />

            <View style={styles.info}>
              <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
              <Text style={styles.price}>₹{item.price}</Text>

              {/* Quantity Controls */}
              <View style={styles.controls}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => dispatch(removeFromCart(item.id))}
                >
                  <Text style={styles.btnText}>-</Text>
                </TouchableOpacity>

                <Text style={styles.qty}>{item.quantity}</Text>

                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() =>
                    dispatch(
                      addToCart({
                        id: item.id,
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
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 80 }}
      />


      {items.length > 0 && (
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => dispatch(clearCart())}
        >
          <Text style={styles.checkoutText}>Clear Cart</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 14,
    fontSize: 18,
    fontWeight: "600",
    backgroundColor: "#2874F0",
    color: "#fff",
  },
  cartText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
  },
  qtyBtn: {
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
  checkoutBtn: {
    position: "absolute",
    bottom: 10,
    left: 10,
    right: 10,
    backgroundColor: "#2874F0",
    padding: 14,
    alignItems: "center",
    borderRadius: 6,
  },
  checkoutText: {
    color: "#fff",
    fontWeight: "600",
  },
  cartItem: {
    flexDirection: "row",
    padding: 12,
    borderBottomWidth: 0.5,
    borderColor: "#ddd",
  },
  image: {
    width: 80,
    height: 80,
    marginRight: 10,
  },
  info: {
    flex: 1,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  price: {
    fontSize: 14,
    fontWeight: "700",
    marginVertical: 4,
  },
  
});

