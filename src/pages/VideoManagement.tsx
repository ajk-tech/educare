import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

interface Video {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl?: string;
  order: number;
}

interface VideoFormData {
  title: string;
  description: string;
  order: string;
  video: File | null;
  thumbnail: File | null;
}

const VideoManagement = () => {
  const { courseId } = useParams();
  const { accessToken } = useAuthStore();
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<VideoFormData>({
    title: '',
    description: '',
    order: '',
    video: null,
    thumbnail: null,
  });

  // Fetch videos for the course
  const { data: videos, isLoading } = useQuery({
    queryKey: ['videos', courseId],
    queryFn: async () => {
      const response = await axios.get(`https://educare-production.up.railway.app/api/courses/${courseId}/videos`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      return response.data as Video[];
    }
  });

  // Add video mutation
  const addVideoMutation = useMutation({
    mutationFn: async (formData: VideoFormData) => {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null) {
          form.append(key, value);
        }
      });

      const response = await axios.post(
        `https://educare-production.up.railway.app/api/courses/${courseId}/videos`,
        form,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['videos', courseId] });
      setShowForm(false);
      resetForm();
    },
  });

  // Update video mutation
  const updateVideoMutation = useMutation({
    mutationFn: async (data: { id: string; formData: Partial<VideoFormData> }) => {
      const form = new FormData();
      Object.entries(data.formData).forEach(([key, value]) => {
        if (value !== null) {
          form.append(key, value);
        }
      });

      const response = await axios.put(
        `https://educare-production.up.railway.app/api/courses/${courseId}/videos/${data.id}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['videos', courseId] });
      setShowForm(false);
      resetForm();
    },
  });

  // Delete video mutation
  const deleteVideoMutation = useMutation({
    mutationFn: async (videoId: string) => {
      await axios.delete(
        `https://educare-production.up.railway.app/api/courses/${courseId}/videos/${videoId}`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['videos', courseId] });
    },
  });

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      order: '',
      video: null,
      thumbnail: null,
    });
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      const updateData = {
        title: formData.title,
        description: formData.description,
        order: formData.order,
        thumbnail: formData.thumbnail,
      };
      await updateVideoMutation.mutateAsync({ id: editingId, formData: updateData });
    } else {
      await addVideoMutation.mutateAsync(formData);
    }
  };

  const handleEdit = (video: Video) => {
    setFormData({
      title: video.title,
      description: video.description,
      order: video.order.toString(),
      video: null,
      thumbnail: null,
    });
    setEditingId(video.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (videoId: string) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      await deleteVideoMutation.mutateAsync(videoId);
    }
  };

  if (isLoading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Video Management</h1>
        <button
          onClick={() => {
            setShowForm(!showForm);
            if (!showForm) resetForm();
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
        >
          {showForm ? 'Hide Form' : 'Add New Video'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Order</label>
              <input
                type="number"
                required
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            {!editingId && (
              <div>
                <label className="block text-sm font-medium text-gray-700">Video</label>
                <input
                  type="file"
                  required
                  accept="video/*"
                  onChange={(e) => setFormData({ ...formData, video: e.target.files?.[0] || null })}
                  className="mt-1 block w-full"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700">
                {editingId ? 'New Thumbnail (Optional)' : 'Thumbnail (Optional)'}
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFormData({ ...formData, thumbnail: e.target.files?.[0] || null })}
                className="mt-1 block w-full"
              />
            </div>
          </div>

          <div className="mt-6 flex gap-4">
            <button
              type="submit"
              disabled={addVideoMutation.isPending || updateVideoMutation.isPending}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md disabled:opacity-50"
            >
              {editingId ? 'Update Video' : 'Add Video'}
            </button>
            <button
              type="button"
              onClick={() => {
                resetForm();
                setShowForm(false);
              }}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-md"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos?.map((video) => (
          <div key={video.id} className="bg-white rounded-lg shadow overflow-hidden">
            {video.thumbnailUrl ? (
              <img src={video.thumbnailUrl} alt={video.title} className="w-full h-48 object-cover" />
            ) : (
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
            )}
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2">{video.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{video.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Order: {video.order}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(video)}
                    className="bg-blue-100 text-blue-600 px-3 py-1 rounded-md text-sm hover:bg-blue-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(video.id)}
                    className="bg-red-100 text-red-600 px-3 py-1 rounded-md text-sm hover:bg-red-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoManagement;
