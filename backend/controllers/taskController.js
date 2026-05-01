const Task = require('../models/Task');
const Project = require('../models/Project');

// @desc    Get tasks (for a project or all tasks for user)
// @route   GET /api/tasks
// @route   GET /api/projects/:projectId/tasks
// @access  Private
exports.getTasks = async (req, res) => {
  try {
    let query;

    if (req.params.projectId) {
      query = Task.find({ project: req.params.projectId });
    } else {
      // If no project ID, get tasks assigned to the user or created by the user
      if (req.user.role === 'Admin') {
        query = Task.find();
      } else {
        query = Task.find({
          $or: [{ assignedTo: req.user.id }, { createdBy: req.user.id }]
        });
      }
    }

    query = query.populate({
      path: 'project',
      select: 'name description'
    }).populate('assignedTo', 'name email');

    const tasks = await query;

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
exports.getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate({
        path: 'project',
        select: 'name description owner members'
      })
      .populate('assignedTo', 'name email');

    if (!task) {
      return res.status(404).json({ success: false, message: `No task found with id ${req.params.id}` });
    }

    // Access control: User must be Admin, Task Creator, Assigned User, or Project Member
    const isProjectMember = task.project.members.some(m => m.toString() === req.user.id);
    const isProjectOwner = task.project.owner.toString() === req.user.id;
    const isAssigned = task.assignedTo && task.assignedTo._id.toString() === req.user.id;
    const isCreator = task.createdBy.toString() === req.user.id;

    if (!isProjectMember && !isProjectOwner && !isAssigned && !isCreator && req.user.role !== 'Admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to view this task' });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new task
// @route   POST /api/projects/:projectId/tasks
// @access  Private
exports.createTask = async (req, res) => {
  try {
    req.body.project = req.params.projectId;
    req.body.createdBy = req.user.id;

    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({ success: false, message: `No project found with id ${req.params.projectId}` });
    }

    // Ensure user is authorized to add a task to this project
    const isProjectMember = project.members.some(m => m.toString() === req.user.id);
    const isProjectOwner = project.owner.toString() === req.user.id;

    if (!isProjectMember && !isProjectOwner && req.user.role !== 'Admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to add a task to this project' });
    }

    const task = await Task.create(req.body);

    res.status(201).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
exports.updateTask = async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: `No task found with id ${req.params.id}` });
    }

    // Similar access control check to getTask could go here
    
    task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: `No task found with id ${req.params.id}` });
    }

    await task.deleteOne();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
