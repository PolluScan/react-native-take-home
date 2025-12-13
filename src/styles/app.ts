// src/styles.ts

import { StyleSheet } from "react-native";

export const appStyles = StyleSheet.create({
  // Global Container Styles
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  profileContainer: {
    marginTop: 50,
    padding: 10,
  },

  // Header Styles
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },

  // Input Field Group Styles
  inputGroup: {
    marginTop: 15,
  },
  inputLabel: {
    fontSize: 16,
    marginBottom: 5,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 4,
    fontSize: 16,
  },

  // Button Styles
  buttonPrimary: {
    backgroundColor: "#007AFF",
    padding: 12,
    borderRadius: 6,
    marginTop: 20,
    alignItems: "center",
  },
  buttonSecondary: {
    // Clear All Button
    backgroundColor: "#FF3B30",
    padding: 12,
    borderRadius: 6,
    marginTop: 15,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  // Display/Counter Styles
  counterContainer: {
    marginTop: 25,
  },
  counterText: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  expensiveCalcText: {
    fontSize: 14,
    color: "#666",
  },

  // User List Map Rendering (Bad practice, but styled here for completeness)
  userMapItemContainer: {
    padding: 10,
    backgroundColor: "#f0f0f0",
    marginBottom: 8,
    borderRadius: 4,
  },
  userMapName: {
    fontSize: 16,
  },
  userMapId: {
    fontSize: 12,
    color: "#666",
  },

  // Footer/Disclaimer Styles
  footerContainer: {
    marginTop: 20,
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
  },
  scrollContainer: {
    // 1. Padding: Creates space around the entire scrollable content (Form + List)
    paddingHorizontal: 20,

    // 2. Minimum Height: Ensures content fills at least the screen height
    //    even if the list is empty (keeps the background style consistent)
    //minHeight: "30%",

    // 3. Background/Color: Sets the background color for the page body
    backgroundColor: "#f5f5f5",
  },
  flatListContentContainer:{

  },
  flatListContainer: {
   height: "40%",
    
  },
});
