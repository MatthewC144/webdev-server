import UsersDao from "./dao";
export default function UserRoutes(app) {
    const dao = UsersDao();
    let currentUser = null;
    const signin = async (req, res) => {
    const { username, password } = req.body;
    const currentUser = await dao.findUserByCredentials(username, password);
    if (!currentUser) {
      res.status(401).json({ message: "Unable to login. Try again later." });
      return;
    }
    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };
    const signup = async (req, res) => {
    const existing = await dao.findUserByUsername(req.body.username);
    if (existing) {
      res.status(400).json({ message: "Username already taken" });
      return;
    }
    const currentUser = await dao.createUser(req.body);
    req.session["currentUser"] = currentUser;
    res.json(currentUser);
  };
    const profile = async (req, res) => {
        let currentUser = req.session["currentUser"];
        if (!currentUser) {
            currentUser = await dao.findUserById("999");
            req.session["currentUser"] = currentUser;
        }
        res.json(currentUser);
    };
    const signout = async (req, res) => {
        req.session.destroy();
        res.sendStatus(200);
    };
    const updateUser = async (req, res) => {
        const userId = req.params.userId;
        const userUpdates = req.body;
        await dao.updateUser(userId, userUpdates);
        currentUser = await dao.findUserById(userId);
        res.json(currentUser);
    };

    app.post("/api/users/signup", signup);
    app.post("/api/users/signin", signin);
    app.post("/api/users/signout", signout);
    app.get("/api/users/profile", profile);
    app.put("/api/users/:userId", updateUser);

}
