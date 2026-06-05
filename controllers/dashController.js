import { prisma } from "../lib/prisma.config.js";


async function dashHome(req, res) {

    console.log("test")
    res.send("Dash Page Back End")
}

async function getProfiles(req, res) {
    
  try {
    const currentUserId = req.user;

    const users = await prisma.user.findMany({
      where: {
        id: {
          not: currentUserId,
        },
      },
      select: {
        id: true,
        name: true,

        followers: {
          where: {
            followerId: currentUserId,
          },
        },
      },
    });

    const formattedUsers = users.map((user) => ({
      id: user.id,
      name: user.name,
      isFollowing: user.followers.length > 0,
    }));

    return res.status(200).json(formattedUsers);

  } catch (error) {
    console.error("Error fetching profiles:", error);

    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
}

async function followUser(req, res) {
  console.log(req.body)
  console.log("COOKIE:", req.headers.cookie);
  console.log("SESSION:", req.session);
  console.log("USER:", req.user);
  //console.log(req.user.id)
    /* try {
      
    const followerId = req.user.id;
    const { followingId } = req.body;

    await prisma.follow.create({
      data: {
        followerId,
        followingId,
      },
    });

    return res.status(201).json({
      message: "User followed successfully",
    });

  } catch (error) {
    console.error("Follow Error:", error);

    return res.status(500).json({
      error: "Unable to follow user",
    });
  } */
}

async function unfollowUser(req, res) {
    try {
    const followerId = req.user.id;
    const { followingId } = req.body;

    await prisma.follow.delete({
      where: {
        followerId_followingId: {
          followerId,
          followingId,
        },
      },
    });

    return res.status(200).json({
      message: "User unfollowed successfully",
    });

  } catch (error) {
    console.error("Unfollow Error:", error);

    return res.status(500).json({
      error: "Unable to unfollow user",
    });
  }
}

export { dashHome, getProfiles, unfollowUser, followUser }