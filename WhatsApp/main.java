class User {
    String id;
    String name;
    String description;

    User(String id, String name, String description) {
        this.id = id;
        this.name = name;
        this.description = description;
    }
}


class Chat {
    void send(User from, User to, String msg) {
        System.out.println(from.name + " => " + to.name + " : " + msg);
    }

    void sendGroup(User from, String groupName, String msg) {
        System.out.println(from.name + " => " + groupName + " : " + msg);
    }
    
    void deleteFromMe(User from) {
        System.out.println("Message deleted for me (" + from.name + ")" );
    }

    void deleteFromEveryone(User from) {
        System.out.println("Message deleted for everyone by "+ from.name);
    }
}

class Call {
    void voice(User from, User to) {
        System.out.println(from.name + " voice calling " + to.name);
    }

    void video(User from, User to) {
        System.out.println(from.name + " video calling " + to.name);
    }
    
    void grpvoice(User from, String groupName) {
    	System.out.println(from.name +" Group voice calling " + groupName);
    }
    
    void grpvideo(User from, String groupName) {
    	System.out.println(from.name +" Group video calling " + groupName);
    }
}



public class Main {
	public static void main(String[] args) {
		
		 User u1 = new User("1", "Sanjeevitha", "Student");
	     User u2 = new User("2", "Sri", "Teacher");

         Chat chat = new Chat();
	     Call call = new Call();
	     
	     chat.send(u1, u2, "Hi!");
	     chat.sendGroup(u1, "Budddies", "Hello all!\n");
	     System.out.println();
	     chat.deleteFromMe(u1);
	     chat.deleteFromEveryone(u2);
	     
	     System.out.println();
	     call.voice(u1, u2);
	     call.video(u2, u1);
	     System.out.println();
	     call.grpvoice(u2, "Buddies:)");
	     call.grpvideo(u1, "We!!");
	}
}
