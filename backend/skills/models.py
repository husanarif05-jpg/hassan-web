from django.db import models

class Skill(models.Model):
    CATEGORY_CHOICES = [
        ('technical', 'Technical'),
        ('framework', 'Framework / Library'),
        ('database', 'Database'),
        ('tool', 'Tool / Platform'),
        ('soft', 'Soft Skill'),
        ('language', 'Programming Language'),
    ]

    name = models.CharField(max_length=50)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='technical')
    proficiency = models.IntegerField(default=80, help_text="Percentage 0-100")
    icon = models.CharField(max_length=50, blank=True, help_text="Icon class or emoji")
    order = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.name} ({self.category})"

    class Meta:
        ordering = ['category', 'order']
