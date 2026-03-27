import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Text "mo:core/Text";

actor {
  type ProjectType = {
    #flex;
    #sunboard;
    #wallpaper;
  };

  type QuoteRequest = {
    name : Text;
    email : Text;
    projectType : ProjectType;
    message : Text;
    timestamp : Time.Time;
  };

  module QuoteRequest {
    public func compare(q1 : QuoteRequest, q2 : QuoteRequest) : Order.Order {
      if (q1.timestamp < q2.timestamp) { #less } else if (q1.timestamp > q2.timestamp) { #greater } else {
        Text.compare(q1.email, q2.email);
      };
    };
  };

  let quotes = Map.empty<Text, QuoteRequest>();

  public shared ({ caller }) func submitQuote(name : Text, email : Text, projectType : ProjectType, message : Text) : async () {
    let timestamp = Time.now();
    let quote : QuoteRequest = {
      name;
      email;
      projectType;
      message;
      timestamp;
    };
    quotes.add(email # timestamp.toText(), quote);
  };

  public query ({ caller }) func getAllQuotes() : async [QuoteRequest] {
    quotes.values().toArray().sort();
  };
};
