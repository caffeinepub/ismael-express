import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Array "mo:core/Array";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let contactMessages = Map.empty<Text, ContactSubmission>();

  var nextId = 0;

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async () {
    let submission : ContactSubmission = {
      name;
      email;
      message;
      timestamp = Time.now();
    };
    let id = nextId.toText();
    contactMessages.add(id, submission);
    nextId += 1;
  };

  public query ({ caller }) func getAllMessages() : async [ContactSubmission] {
    contactMessages.values().toArray();
  };
};
