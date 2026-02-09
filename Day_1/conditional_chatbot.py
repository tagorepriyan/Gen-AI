def chatbot_response(user_input):
    user_input = user_input.lower()
    bot_response = ""
    if user_input == "hi":
        bot_response = "Hello!"
    elif user_input == "how are you?":
        bot_response = "I'm good, thank you!"
    elif user_input == "what's your name?":
        bot_response = "I'm a chatbot created by OpenAI."
    elif user_input == "bye":
        bot_response = "Goodbye!"
    else:
        bot_response = "Sorry, I don't understand that."
    return bot_response
# Example usage
user_input = input("You: ")
response = chatbot_response(user_input)
print("Chatbot:", response)