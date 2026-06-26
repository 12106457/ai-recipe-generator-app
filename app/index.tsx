import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Recipe = {
  success: true;
  title: string;
  ingredients: string[];
  steps: string[];
};

type ErrorResponse = {
  success: false;
  message: string;
};

type GeminiResponse = Recipe | ErrorResponse;

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

export default function App() {
  const [ingredients, setIngredients] = useState("");
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(false);

  const generateRecipe = async () => {
    if (!ingredients.trim()) {
      Alert.alert("Error", "Please enter ingredients.");
      return;
    }

    try {
      setLoading(true);
      setRecipe(null);

      const prompt = `
      You are an expert cooking assistant.

      The user will provide a comma-separated list of items.

      Rules:

      1. Identify which items are valid food ingredients.

      2. Ignore spelling mistakes and recognize common ingredient names.

      3. Ignore any non-food items such as:
      phone, soap, laptop, charger, keyboard, mouse, bottle, pen, notebook, television, shoes, etc.

      4. If there are fewer than TWO valid edible ingredients, DO NOT generate a recipe.

      Instead return:

      {
        "success": false,
        "message": "The provided items are not valid cooking ingredients. Please enter at least two edible ingredients."
      }

      5. If there are enough edible ingredients:

      - Use ONLY ingredients from the user's input.
      - Never invent or add ingredients.
      - If seasoning (salt, pepper, oil, water) is required, mention them as optional.

      Return:

      {
        "success": true,
        "title": "",
        "ingredients": [],
        "steps": []
      }

      6. Return ONLY valid JSON.

      7. Never wrap the JSON inside markdown.

      User Input:
      ${ingredients}
      `;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: prompt,
                  },
                ],
              },
            ],
            generationConfig: {
              responseMimeType: "application/json",
            },
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        console.log(data);

        Alert.alert(
          "API Error",
          data?.error?.message || "Something went wrong.",
        );
        return;
      }

      const content = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

      let parsedRecipe: GeminiResponse;

      try {
        parsedRecipe = JSON.parse(content);
      } catch {
        Alert.alert("Error", "Invalid response received from AI.");
        return;
      }

      if (!parsedRecipe.success) {
        Alert.alert("Invalid Ingredients", parsedRecipe.message);
        return;
      }

      setRecipe(parsedRecipe);
    } catch (error) {
      console.log(error);

      Alert.alert(
        "Error",
        "Failed to generate recipe. Please check your internet connection.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Smart Ingredient Recipe Generator</Text>

        <TextInput
          style={styles.input}
          placeholder="Example: chicken, rice, broccoli"
          value={ingredients}
          onChangeText={setIngredients}
          multiline
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.disabledButton]}
          onPress={generateRecipe}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Generating Recipe..." : "Generate Recipe "}
          </Text>
        </TouchableOpacity>

        {loading && (
          <ActivityIndicator size="large" style={{ marginTop: 20 }} />
        )}

        {recipe && (
          <View style={styles.card}>
            <Text style={styles.title}>{recipe.title}</Text>

            <Text style={styles.section}>Ingredients</Text>

            {recipe.ingredients.map((item, index) => (
              <Text key={index} style={styles.listItem}>
                • {item}
              </Text>
            ))}

            <Text style={[styles.section, { marginTop: 20 }]}>
              Instructions
            </Text>

            {recipe.steps.map((step, index) => (
              <Text key={index} style={styles.listItem}>
                {index + 1}. {step}
              </Text>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 40,
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 15,
    minHeight: 120,
    textAlignVertical: "top",
    fontSize: 16,
  },

  button: {
    marginTop: 20,
    backgroundColor: "#2563eb",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  disabledButton: {
    opacity: 0.7,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  card: {
    marginTop: 30,
    backgroundColor: "#f5f5f5",
    padding: 20,
    borderRadius: 15,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },

  section: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  listItem: {
    fontSize: 16,
    marginBottom: 8,
    lineHeight: 24,
  },
});
