const Post = require("../models/postModel");
const Like = require("../models/likeModel");

// Like a post
exports.likePost = async (req, res) => {
    try {
        const { post, user } = req.body;

        // Create and save the like
        const like = new Like({ post, user });
        const savedLike = await like.save();

        // Update the post's likes array
        const updatedPost = await Post.findByIdAndUpdate(
            post,
            { $push: { likes: savedLike._id } },
            { new: true }
        ).populate("likes");

        res.json({ post: updatedPost });
    } catch (error) {
        return res.status(400).json({ error: "Error while liking post" });
    }
};

// Unlike a post
exports.unlikePost = async (req, res) => {
    try {
        const { post, like } = req.body;

        // Find and delete the Like
        const deletedLike = await Like.findOneAndDelete({
            _id: like,
            post: post,
        });

        if (!deletedLike) {
            return res.status(404).json({ error: "Like not found" });
        }

        // Remove the like reference from the post
        const updatedPost = await Post.findByIdAndUpdate(
            post,
            { $pull: { likes: deletedLike._id } },
            { new: true }
        ).populate("likes");

        res.json({ post: updatedPost });
    } catch (error) {
        return res.status(400).json({ error: "Error while unliking post" });
    }
};
